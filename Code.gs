/**
 * AMM COSMOS – script de synchronisation Google Sheets
 * --------------------------------------------------------
 * À coller dans le Google Sheets « AMM COSMOS – Base de synchronisation »
 * (menu Extensions > Apps Script), puis à déployer en « Application Web ».
 *
 * Rôle : base commune et sauvegarde de l'application AMM COSMOS.
 *  - un onglet par base (REGISTRE_AMM, PRODUITS, QUERIES…) : 1 ligne = 1 enregistrement
 *  - ligne 1 = clés techniques (colonnes du classeur Excel d'origine), ligne 2 = libellés
 *  - onglet CONFIG : paramètres, listes et catalogue CTD de l'application
 *
 * SÉCURITÉ – deux clés, à remplacer par des codes secrets de votre choix (différents) :
 *  - CLE_ADMIN    : administrateur – consulte ET modifie (ajout, modification, suppression, import)
 *  - CLE_LECTURE  : autres utilisateurs – consultation uniquement ; toute modification est refusée ici
 * Faites-les commencer par UNI, sans espace (8 à 20 caractères) : elles serviront aussi à l'écran d'accès.
 * La clé saisie dans l'application (Import / export > Synchronisation) détermine le rôle de l'appareil.
 *
 * CODES PERSONNELS : l'administrateur les crée et les révoque depuis l'application
 * (Registres > Accès des utilisateurs). Un code peut être limité à un seul laboratoire.
 *. Ils sont stockés chiffrés (empreinte SHA-256) dans l'onglet
 * ACCES de ce classeur et ne donnent QUE la consultation.
 */
const CLE_ADMIN   = 'UNI-ADMIN-CHANGEZ-MOI';
const CLE_LECTURE = 'UNI-LECTURE-CHANGEZ-MOI';

const BASES = ['REGISTRE_AMM','WORKFLOW','CHECKLIST_DOCS','ECHANGES_AUTORITE','QUERIES','PAIEMENTS',
  'DECISIONS_AMM','VARIATIONS_RENOUV','ENGAGEMENTS','DEMANDEURS','LABORATOIRES','FABRICANTS',
  'PRODUITS','MANDATS','PAYS','LIENS_DEM_LABO','LIENS_PROD_FAB','JOURNAL'];

function doGet(e) { return traiter_(e && e.parameter ? e.parameter : {}); }

function doPost(e) {
  let p = {};
  try { p = JSON.parse(e.postData.contents); } catch (err) { return sortie_({ ok: false, erreur: 'Requête illisible' }); }
  return traiter_(p);
}

function traiter_(p) {
  if (/CHANGEZ-MOI/.test(CLE_ADMIN + CLE_LECTURE) || CLE_ADMIN === CLE_LECTURE)
    return sortie_({ ok: false, erreur: 'Choisissez deux clés différentes en haut du script (CLE_ADMIN et CLE_LECTURE), puis déployez une nouvelle version' });
  const cle = String(p.key || '');
  let role = cle === CLE_ADMIN ? 'admin' : (cle === CLE_LECTURE ? 'lecteur' : '');
  let nom = '', lab = '';
  if (!role && cle) { const u = trouverResponsable_(cle); if (u) { role = 'lecteur'; nom = u.nom; lab = u.lab; } }
  if (!role) return sortie_({ ok: false, erreur: 'Clé de synchronisation invalide' });
  if (role !== 'admin' && p.action !== 'ping' && p.action !== 'pull')
    return sortie_({ ok: false, role: role, erreur: 'Accès en consultation : seul l’administrateur peut modifier la base' });
  const verrou = LockService.getScriptLock();
  verrou.waitLock(30000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    switch (p.action) {
      case 'ping':
        return sortie_({ ok: true, version: 3, role: role, laboratoire: lab, laboratoireNom: nomLabo_(ss, lab), nom: ss.getName(), utilisateur: nom, maj: majGlobale_(), cleLecture: role === 'admin' ? CLE_LECTURE : undefined });
      case 'pull':
        return sortie_({ ok: true, role: role, version: 3, laboratoire: lab, laboratoireNom: nomLabo_(ss, lab), cfg: lireConfig_(ss), data: lab ? filtrerLabo_(lireTout_(ss), lab) : lireTout_(ss), maj: majGlobale_() });
      case 'upsert':
        ecrireLignes_(ss, p.ent, p.keys, p.labels, [p.rec], false);
        return sortie_({ ok: true, maj: toucher_() });
      case 'delete':
        supprimer_(ss, p.ent, p.id);
        return sortie_({ ok: true, maj: toucher_() });
      case 'cfg':
        ecrireConfig_(ss, p.cfg);
        return sortie_({ ok: true, maj: toucher_() });
      case 'pushAll':
        if (p.cfg) ecrireConfig_(ss, p.cfg);
        (p.bases || []).forEach(function (b) { ecrireLignes_(ss, b.ent, b.keys, b.labels, b.rows, true); });
        return sortie_({ ok: true, maj: toucher_() });
      case 'users_list':
        return sortie_({ ok: true, users: listeResponsables_() });
      case 'users_add':
        return sortie_({ ok: true, user: ajouterResponsable_(p.nom, p.fonction, p.code, p.lab) });
      case 'users_revoke':
        majResponsable_(p.id, { actif: 'Non' });
        return sortie_({ ok: true });
      case 'users_reactivate':
        majResponsable_(p.id, { actif: 'Oui' });
        return sortie_({ ok: true });
      case 'users_reset':
        majResponsable_(p.id, { code: p.code });
        return sortie_({ ok: true });
      default:
        return sortie_({ ok: false, erreur: 'Action inconnue' });
    }
  } catch (err) {
    return sortie_({ ok: false, erreur: String(err && err.message || err) });
  } finally {
    verrou.releaseLock();
  }
}

function sortie_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function majGlobale_() { return PropertiesService.getScriptProperties().getProperty('maj') || ''; }
function toucher_() {
  const t = new Date().toISOString();
  PropertiesService.getScriptProperties().setProperty('maj', t);
  return t;
}

/* ---------- Onglets de données ---------- */
function feuille_(ss, ent, keys, labels) {
  if (BASES.indexOf(ent) < 0) throw new Error('Base inconnue : ' + ent);
  let sh = ss.getSheetByName(ent);
  if (!sh) {
    sh = ss.insertSheet(ent);
    sh.getRange(1, 1, 2, keys.length).setValues([keys, labels]);
    sh.setFrozenRows(2);
    sh.getRange(1, 1, 1, keys.length).setFontColor('#8a99a8').setFontSize(8);
    sh.getRange(2, 1, 1, keys.length).setFontWeight('bold').setBackground('#0a2540').setFontColor('#ffffff').setWrap(true);
    sh.hideRows(1);
    return sh;
  }
  // ajoute les colonnes manquantes (nouveaux champs de l'application)
  const enTete = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(String);
  keys.forEach(function (k, i) {
    if (enTete.indexOf(k) < 0) {
      const c = enTete.length + 1;
      sh.getRange(1, c).setValue(k);
      sh.getRange(2, c).setValue(labels[i]).setFontWeight('bold').setBackground('#0a2540').setFontColor('#ffffff');
      enTete.push(k);
    }
  });
  return sh;
}

function ecrireLignes_(ss, ent, keys, labels, rows, remplacer) {
  keys = keys.concat(['_maj']); labels = labels.concat(['Mise à jour (auto)']);
  const sh = feuille_(ss, ent, keys, labels);
  const enTete = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  const nCol = enTete.length, t = new Date().toISOString();
  const versLigne = function (r) {
    return enTete.map(function (k) { return k === '_maj' ? t : (r[k] === undefined || r[k] === null ? '' : r[k]); });
  };
  if (remplacer) {
    if (sh.getLastRow() > 2) sh.getRange(3, 1, sh.getLastRow() - 2, sh.getMaxColumns()).clearContent();
    if (rows.length) {
      const rg = sh.getRange(3, 1, rows.length, nCol);
      rg.setNumberFormat('@');
      rg.setValues(rows.map(versLigne));
    }
    return;
  }
  const r = rows[0];
  const n = sh.getLastRow();
  let ligne = -1;
  if (n > 2) {
    const ids = sh.getRange(3, 1, n - 2, 1).getValues();
    for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(r.A)) { ligne = i + 3; break; }
  }
  if (ligne < 0) ligne = n + 1 < 3 ? 3 : n + 1;
  const rg = sh.getRange(ligne, 1, 1, nCol);
  rg.setNumberFormat('@');
  rg.setValues([versLigne(r)]);
}

function supprimer_(ss, ent, id) {
  const sh = ss.getSheetByName(ent);
  if (!sh || sh.getLastRow() < 3) return;
  const ids = sh.getRange(3, 1, sh.getLastRow() - 2, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === String(id)) sh.deleteRow(i + 3);
}

function lireTout_(ss) {
  const data = {};
  BASES.forEach(function (ent) {
    const sh = ss.getSheetByName(ent);
    data[ent] = [];
    if (!sh || sh.getLastRow() < 3) return;
    const v = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
    const keys = v[0].map(String);
    for (let i = 2; i < v.length; i++) {
      const rec = {};
      keys.forEach(function (k, j) {
        if (!k || k === '_maj') return;
        let x = v[i][j];
        if (x instanceof Date) x = Utilities.formatDate(x, 'UTC', 'yyyy-MM-dd');
        if (x !== '' && x !== null) {
          if (typeof x === 'string' && /^-?\d+(\.\d+)?$/.test(x) && k !== 'A' && x.length < 15) x = Number(x);
          rec[k] = x;
        }
      });
      if (rec.A) data[ent].push(rec);
    }
  });
  return data;
}

/* ---------- Accès limité à un laboratoire ----------
 * Un laboratoire ne reçoit que ses produits et ce qui s'y rattache. Le tri est fait ici, avant l'envoi. */
function lireBase_(ss, ent) {
  const sh = ss.getSheetByName(ent);
  if (!sh || sh.getLastRow() < 3) return [];
  const v = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
  return v.slice(2).map(function (l) { const r = {}; v[0].forEach(function (k, j) { r[String(k)] = String(l[j]); }); return r; });
}
function nomLabo_(ss, lab) {
  if (!lab) return '';
  const l = lireBase_(ss, 'LABORATOIRES').filter(function (r) { return r.A === lab; })[0];
  return l ? l.B : '';
}
function filtrerLabo_(d, lab) {
  const dans = function (liste, cle) { const s = {}; liste.forEach(function (r) { if (r[cle]) s[r[cle]] = true; }); return s; };
  const r = {};
  BASES.forEach(function (b) { r[b] = []; });
  const labDuProduit = function (p) {
    if (p.AB) return p.AB;
    const x = d.REGISTRE_AMM.filter(function (y) { return y.G === p.A; })[0];
    return x ? x.E : '';
  };
  r.PRODUITS = d.PRODUITS.filter(function (p) { return labDuProduit(p) === lab; });
  const prod = dans(r.PRODUITS, 'A');
  r.REGISTRE_AMM = d.REGISTRE_AMM.filter(function (x) { return prod[x.G]; });
  const dos = dans(r.REGISTRE_AMM, 'A');
  ['WORKFLOW', 'CHECKLIST_DOCS', 'ECHANGES_AUTORITE', 'QUERIES', 'PAIEMENTS', 'ENGAGEMENTS'].forEach(function (b) {
    r[b] = d[b].filter(function (x) { return dos[x.B]; });
  });
  r.DECISIONS_AMM = d.DECISIONS_AMM.filter(function (x) { return x.C ? prod[x.C] : dos[x.B]; });
  const amm = dans(r.DECISIONS_AMM, 'A');
  r.VARIATIONS_RENOUV = d.VARIATIONS_RENOUV.filter(function (x) { return x.C ? dos[x.C] : amm[x.B]; });
  r.LABORATOIRES = d.LABORATOIRES.filter(function (x) { return x.A === lab; });
  r.LIENS_DEM_LABO = d.LIENS_DEM_LABO.filter(function (x) { return x.C === lab; });
  r.MANDATS = d.MANDATS.filter(function (x) { return x.C === lab; });
  r.LIENS_PROD_FAB = d.LIENS_PROD_FAB.filter(function (x) { return prod[x.B]; });
  const fab = Object.assign(dans(r.PRODUITS, 'T'), dans(r.LIENS_PROD_FAB, 'C'));
  r.FABRICANTS = d.FABRICANTS.filter(function (x) { return fab[x.A]; });
  const dem = Object.assign(dans(r.PRODUITS, 'S'), dans(r.REGISTRE_AMM, 'C'));
  r.DEMANDEURS = d.DEMANDEURS.filter(function (x) { return dem[x.A]; });
  r.PAYS = d.PAYS;
  return r; // le JOURNAL interne n'est jamais transmis
}

/* ---------- Configuration (paramètres, listes, catalogue) ---------- */
function ecrireConfig_(ss, cfg) {
  let sh = ss.getSheetByName('CONFIG');
  if (!sh) { sh = ss.insertSheet('CONFIG'); sh.getRange('A1:B1').setValues([['Configuration de l’application (ne pas modifier à la main)', 'Mise à jour']]).setFontWeight('bold'); }
  const txt = JSON.stringify(cfg || {});
  const morceaux = [];
  for (let i = 0; i < txt.length; i += 45000) morceaux.push([txt.slice(i, i + 45000)]);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 1).clearContent();
  sh.getRange(2, 1, morceaux.length, 1).setNumberFormat('@').setValues(morceaux);
  sh.getRange('B2').setValue(new Date());
}

function lireConfig_(ss) {
  const sh = ss.getSheetByName('CONFIG');
  if (!sh || sh.getLastRow() < 2) return null;
  const txt = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function (r) { return r[0]; }).join('');
  try { return JSON.parse(txt); } catch (e) { return null; }
}

/* ---------- Codes personnels des Responsables (consultation seule) ---------- */
const ACCES_ENTETE = ['ID', 'Nom', 'Fonction', 'Empreinte du code', 'Actif', 'Créé le', 'Dernier accès', 'Laboratoire (vide = tous)'];
function empreinte_(code) {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'amm-acces|' + code, Utilities.Charset.UTF_8);
  return b.map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join('');
}
function feuilleAcces_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('ACCES');
  if (!sh) {
    sh = ss.insertSheet('ACCES');
    sh.getRange(1, 1, 1, ACCES_ENTETE.length).setValues([ACCES_ENTETE]).setFontWeight('bold').setBackground('#0a2540').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  } else if (String(sh.getRange(1, 8).getValues()[0][0]) !== ACCES_ENTETE[7]) {
    sh.getRange(1, 8).setValue(ACCES_ENTETE[7]).setFontWeight('bold').setBackground('#0a2540').setFontColor('#ffffff');
  }
  return sh;
}
function lignesAcces_() {
  const sh = feuilleAcces_();
  if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, ACCES_ENTETE.length).getValues().map(function (r, i) {
    return { ligne: i + 2, id: String(r[0]), nom: String(r[1]), fonction: String(r[2]), hash: String(r[3]), actif: String(r[4]),
      cree: r[5] instanceof Date ? r[5].toISOString() : String(r[5] || ''), vu: r[6] instanceof Date ? r[6].toISOString() : String(r[6] || ''), lab: String(r[7] || '').trim() };
  });
}
function listeResponsables_() {
  return lignesAcces_().map(function (u) { return { id: u.id, nom: u.nom, fonction: u.fonction, actif: u.actif, cree: u.cree, vu: u.vu, lab: u.lab }; });
}
function trouverResponsable_(code) {
  const h = empreinte_(code);
  const u = lignesAcces_().filter(function (x) { return x.hash === h && x.actif === 'Oui'; })[0];
  if (u) feuilleAcces_().getRange(u.ligne, 7).setValue(new Date());
  return u || null;
}
function ajouterResponsable_(nom, fonction, code, lab) {
  nom = String(nom || '').trim(); code = String(code || '').trim();
  lab = String(lab || '').trim();
  if (!nom) throw new Error('Nom de l’utilisateur manquant');
  if (lab && !nomLabo_(SpreadsheetApp.getActiveSpreadsheet(), lab)) throw new Error('Laboratoire introuvable dans le Google Sheets : utilisez d’abord « Envoyer tout vers Google Sheets »');
  if (code.length < 6) throw new Error('Le code doit comporter au moins 6 caractères');
  if (code === CLE_ADMIN || code === CLE_LECTURE) throw new Error('Ce code est déjà utilisé comme clé du script');
  const h = empreinte_(code);
  const lignes = lignesAcces_();
  if (lignes.some(function (x) { return x.hash === h; })) throw new Error('Ce code est déjà attribué à un autre responsable');
  const n = lignes.reduce(function (m, x) { const k = parseInt(String(x.id).replace('RSP-', ''), 10); return isNaN(k) ? m : Math.max(m, k); }, 0) + 1;
  const id = 'RSP-' + ('00' + n).slice(-3);
  feuilleAcces_().appendRow([id, nom, String(fonction || ''), h, 'Oui', new Date(), '', lab]);
  return { id: id, nom: nom, fonction: String(fonction || ''), actif: 'Oui' };
}
function majResponsable_(id, champs) {
  const u = lignesAcces_().filter(function (x) { return x.id === String(id); })[0];
  if (!u) throw new Error('Responsable introuvable');
  const sh = feuilleAcces_();
  if (champs.actif) sh.getRange(u.ligne, 5).setValue(champs.actif);
  if (champs.code) {
    const h = empreinte_(String(champs.code).trim());
    if (lignesAcces_().some(function (x) { return x.hash === h && x.id !== u.id; })) throw new Error('Ce code est déjà attribué');
    sh.getRange(u.ligne, 4).setValue(h); sh.getRange(u.ligne, 5).setValue('Oui');
  }
}

/** À lancer une fois depuis l'éditeur (bouton Exécuter) pour autoriser le script. */
function autoriser() {
  SpreadsheetApp.getActiveSpreadsheet().getName();
  Logger.log('Autorisation OK – vous pouvez déployer l’application Web.');
}
