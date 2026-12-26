/* Langue de l'interface : français (d'origine) ou anglais. Les données enregistrées restent telles qu'elles ont été saisies ;
   seul l'affichage est traduit. Ce fichier est identique dans les trois applications (même réglage partagé). */
(()=>{
const KEY='amm-lang',RAW=`Tableau de bord|Dashboard
Tableau|Dashboard
de bord|
Produits|Products
Réponses|Responses
Calendrier|Calendar
Registres|Registers
Navigation principale|Main navigation
AMM UNI PHARMA, tableau de bord|MA UNI PHARMA, dashboard
AMM DKT, tableau de bord|MA DKT, dashboard
Installer|Install
Se déconnecter (verrouiller l'application)|Sign out (lock the application)
Se déconnecter|Sign out
Se déconnecter ?|Sign out?
Déconnexion|Sign out
Déconnecter|Disconnect
Situation au #|Status as of #
non synchronisé|not synchronised
synchronisé ✓ #|synchronised ✓ #
synchronisé ✓|synchronised ✓
⚠ synchro en échec|⚠ sync failed
# envoi(s) en attente|# upload(s) pending
données sur cet appareil|data on this device
base partagée|shared database
Importez votre classeur pour afficher le tableau de bord|Import your workbook to display the dashboard
L'application est installée, mais cet appareil ne contient encore aucun dossier.|The application is installed, but this device does not contain any dossier yet.
La base partagée ne contient encore aucun dossier.|The shared database does not contain any dossier yet.
Accès en consultation : les données arriveront dès que l'administrateur les aura envoyées.|Read-only access: the data will arrive as soon as the administrator has sent it.
Choisir le classeur Excel|Choose the Excel workbook
Choisir le classeur Excel DKT|Choose the DKT Excel workbook
Fichier .xlsx, ou sauvegarde .json de cette application.|.xlsx file, or .json backup from this application.
Rejoindre un registre déjà partagé|Join a register that is already shared
Scanner le QR code|Scan the QR code
Saisir un code personnel|Enter a personal code
Icône AMM UNI PHARMA|MA UNI PHARMA icon
Icône AMM DKT|MA DKT icon
Installez l'application sur cet appareil|Install the application on this device
Icône sur l'écran d'accueil, ouverture en plein écran, fonctionnement hors connexion.|Home screen icon, full-screen display, works offline.
Installer l'application|Install the application
Installer l'application sur cet appareil|Install the application on this device
Installer sur cet appareil|Install on this device
Gestion réglementaire|Regulatory management
Choisissez un code d'accès commençant par|Choose an access code starting with
, d'au moins # caractères (lettres, chiffres ou symboles)|, with at least # characters (letters, digits or symbols)
, suivi d'au moins # caractères (lettres, chiffres ou symboles)|, followed by at least # characters (letters, digits or symbols)
Nouvelle règle : le code d'accès doit commencer par|New rule: the access code must start with
. Choisissez un nouveau code (au moins # caractères en tout).|. Choose a new code (at least # characters in total).
. Choisissez un nouveau code (DKT suivi d'au moins # caractères).|. Choose a new code (DKT followed by at least # characters).
Le code doit commencer par|The code must start with
(en majuscules).|(in capital letters).
Code d'accès|Access code
Clavier numérique|Numeric keypad
Afficher le code|Show the code
Afficher les codes|Show the codes
Confirmer|Confirm
Confirmation|Confirmation
Confirmer le code PIN|Confirm the code
Enregistrer le code|Save the code
J'ai un code personnel fourni par l'administrateur|I have a personal code from the administrator
Entrez le|Enter the
code personnel|personal code
fourni par l'administrateur (ex. UNI-XXXXXX). Il servira aussi à déverrouiller l'application sur cet appareil.|provided by the administrator (e.g. UNI-XXXXXX). It will also unlock the application on this device.
fourni par l'administrateur (ex. DKT-XXXXXX). Il servira aussi à déverrouiller l'application sur cet appareil.|provided by the administrator (e.g. DKT-XXXXXX). It will also unlock the application on this device.
Se connecter|Sign in
Créer plutôt un code pour cet appareil|Create a code for this device instead
Code incorrect.|Incorrect code.
Entrez votre code d'accès|Enter your access code
Code de cet appareil, ou code personnel fourni par l'administrateur|Code for this device, or personal code from the administrator
Déverrouiller|Unlock
Code oublié ?|Forgotten code?
Le code ne peut pas être récupéré. Pour le réinitialiser, il faut|The code cannot be recovered. To reset it, you must
effacer toutes les données|erase all the data
de l'application sur ce téléphone (vous pourrez ensuite réimporter une sauvegarde .json ou le classeur).|of the application on this phone (you can then re-import a .json backup or the workbook).
Effacer les données et réinitialiser|Erase the data and reset
Les deux codes ne correspondent pas.|The two codes do not match.
Code d'accès enregistré|Access code saved
Vérification du code auprès du serveur…|Checking the code with the server…
Bienvenue {a} (consultation)|Welcome {a} (read-only)
Connecté en administrateur|Signed in as administrator
Connecté en consultation|Signed in (read-only)
Session administrateur|Administrator session
Session fermée|Session closed
Aucun code d'accès défini|No access code defined
Le code doit comporter de # à # caractères en tout, sans espace.|The code must have # to # characters in total, without spaces.
Le code doit comporter de # à # caractères (DKT + au moins #), sans espace.|The code must have # to # characters (DKT + at least #), without spaces.
Code refusé : ce n'est ni le code de cet appareil, ni un code reconnu par le Google Sheets {a}. Si vous venez de changer la clé dans le script, déployez une « Nouvelle version ».|Code refused: it is neither this device's code nor a code recognised by the {a} Google Sheets. If you have just changed the key in the script, deploy a "New version".
Connexion impossible : {a}|Unable to sign in: {a}
L'application sera verrouillée et votre code d'accès vous sera demandé pour revenir. Vos données restent enregistrées sur cet appareil.|The application will be locked and you will need your access code to return. Your data stays saved on this device.
⚠ # modification(s) pas encore envoyée(s) vers Google Sheets : elles partiront à la prochaine connexion.|⚠ # change(s) not yet sent to Google Sheets: they will be sent at the next connection.
Utilisateur non nommé|Unnamed user
Utilisateur de cet appareil (non synchronisé)|User of this device (not synchronised)
Utilisateur de cet appareil|User of this device
Utilisateur|User
Administrateur|Administrator
Consultation|Read-only
consultation|read-only
Responsable – consultation|Reviewer – read-only
Responsable|Person in charge
Laboratoire {a} – consultation|Laboratory {a} – read-only
{b} – Laboratoire {a} – consultation|{b} – Laboratory {a} – read-only
Éditeur|Editor
Lecteur|Viewer
Propriétaire|Owner
Connecté|Signed in
Session ouverte à #|Session opened at #
Ordinateur|Computer
Téléphone / tablette|Phone / tablet
Dernière synchro #|Last sync #
Indiquer mon nom|Enter my name
Modifier le nom|Change the name
Bonjour {a}|Hello {a}
Votre nom|Your name
Affiché sur la page d'accueil et enregistré dans le journal pour chaque modification faite depuis cet appareil.|Shown on the home page and recorded in the log for every change made from this device.
Prénom et nom|First and last name
Plus tard|Later
Enregistrer|Save
Annuler|Cancel
Fermer|Close
Retour|Back
Créer|Create
Voir|View
Ouvrir|Open
Ajouter|Add
Modifier|Edit
Supprimer|Delete
Dupliquer|Duplicate
Mettre à jour|Update
Renseigner|Fill in
Saisir|Enter
Actualiser|Refresh
Choisir…|Choose…
Rechercher…|Search…
Total|Total
Aucun.|None.
Aucun enregistrement.|No records.
aujourd'hui|today
dans # jours|in # days
dans # jour|in # day
dans # j|in # d
# jours de retard|# days overdue
# jour de retard|# day overdue
# j de retard|# d overdue
En retard de # jours|# days overdue
En retard de # jour|# day overdue
En retard|Overdue
en retard|overdue
# en retard|# overdue
# j|# d
jours de retard sur la première échéance ABREMA|days overdue on the first ABREMA deadline
jour de retard sur la première échéance ABREMA|day overdue on the first ABREMA deadline
jours avant la prochaine échéance ABREMA|days until the next ABREMA deadline
jour avant la prochaine échéance ABREMA|day until the next ABREMA deadline
# questions ouvertes sur # produits, première échéance le #.|# open questions on # products, first deadline on #.
# questions ouvertes sur # produit, première échéance le #.|# open questions on # product, first deadline on #.
# question ouverte sur # produit, première échéance le #.|# open question on # product, first deadline on #.
# questions ouvertes sur # produits, première échéance le #, dont # en retard.|# open questions on # products, first deadline on #, # of them overdue.
# questions ouvertes sur # produit, première échéance le #, dont # en retard.|# open questions on # product, first deadline on #, # of them overdue.
# question ouverte sur # produit, première échéance le #, dont # en retard.|# open question on # product, first deadline on #, # of them overdue.
Aucune question ABREMA ouverte|No open ABREMA question
# dossiers dans le registre.|# dossiers in the register.
# dossier dans le registre.|# dossier in the register.
{a}, représentant local de # laboratoires|{a}, local representative of # laboratories
{a}, représentant local de # laboratoire|{a}, local representative of # laboratory
{a}, représenté par {b}|{a}, represented by {b}
À envoyer|To send
Au laboratoire|With the laboratory
Réponse reçue|Reply received
Déposée|Submitted
Clôturée|Closed
# à envoyer|# to send
# au laboratoire|# with the laboratory
# réponse reçue|# reply received
# réponses reçues|# replies received
# déposée|# submitted
# clôturée|# closed
Dossiers AMM|MA dossiers
Dossiers|Dossiers
Dossier|Dossier
Dossiers actifs|Active dossiers
En attente de compléments|Awaiting additional information
AMM approuvées|MAs approved
Dossiers en retard|Overdue dossiers
Alertes suivies|Alerts tracked
Laboratoires représentés|Laboratories represented
Laboratoire non renseigné|Laboratory not specified
Laboratoire :|Laboratory:
Laboratoire|Laboratory
Laboratoires|Laboratories
Produit|Product
Tous les laboratoires|All laboratories
(Tous les laboratoires)|(All laboratories)
(Tous les demandeurs)|(All applicants)
Tous les produits|All products
# produits|# products
# produit|# product
# dossiers|# dossiers
# dossier|# dossier
# question|# question
# questions|# questions
# réponse|# response
# réponses|# responses
# question ouverte|# open question
# questions ouvertes|# open questions
aucune question ouverte|no open question
Aucune question ouverte|No open question
prochaine échéance dans # jours|next deadline in # days
prochaine échéance dans # jour|next deadline in # day
prochaine échéance aujourd'hui|next deadline today
À faire pour répondre à l'ABREMA|To do to answer ABREMA
Relancer {a} pour # réponse : {b}|Remind {a} of # response: {b}
Relancer {a} pour # réponses : {b}|Remind {a} of # responses: {b}
Déposer # réponse à l'ABREMA : {b}|Submit # response to ABREMA: {b}
Déposer # réponses à l'ABREMA : {b}|Submit # responses to ABREMA: {b}
Transmettre # question à {a} : {b}|Forward # question to {a}: {b}
Transmettre # questions à {a} : {b}|Forward # questions to {a}: {b}
Transmettre # question au laboratoire : {b}|Forward # question to the laboratory: {b}
Transmettre # questions au laboratoire : {b}|Forward # questions to the laboratory: {b}
Préparer # réponse : {b}|Prepare # response: {b}
Préparer # réponses : {b}|Prepare # responses: {b}
# réponse en cours de dépôt par {a} : {b}|# response being submitted by {a}: {b}
# réponses en cours de dépôt par {a} : {b}|# responses being submitted by {a}: {b}
le laboratoire|the laboratory
le représentant local|the local representative
Échéance le #|Deadline #
Échéance interne le #|Internal deadline #
Échéance|Deadline
Échéance interne|Internal deadline
À régulariser dans le registre|To correct in the register
Certificat BPF expiré : {a}|GMP certificate expired: {a}
Certificat BPF à renouveler : {a}|GMP certificate to renew: {a}
N° {a}, expiré le #|No. {a}, expired on #
Expire le #|Expires on #
non renseigné|not specified
Non renseigné|Not specified
Non renseignée|Not specified
Aucun mandat valide enregistré : {a}|No valid mandate recorded: {a}
Le mandat du représentant local n'est pas dans le registre|The local representative's mandate is not in the register
Date de dépôt à renseigner : {a}|Submission date missing: {a}
Numéro officiel de dépôt manquant : {a}|Official submission number missing: {a}
Checklist CTD à créer : {a}|CTD checklist to create: {a}
# documents par dossier|# documents per dossier
Nom, DCI, classe ou laboratoire|Name, INN, class or laboratory
Rechercher un produit|Search for a product
Nouveau produit|New product
Aucun produit trouvé.|No product found.
Étape #|Step #
Étape|Step
Réponses à l'ABREMA|Responses to ABREMA
Réponses ABREMA|ABREMA responses
Questions ABREMA|ABREMA questions
Exporter en Excel|Export to Excel
À fournir : {a}|To provide: {a}
Marquer transmise au laboratoire|Mark as sent to the laboratory
Réponse reçue du laboratoire|Reply received from the laboratory
Déposée à l'ABREMA|Submitted to ABREMA
Clôturer|Close
Détail|Details
Étape précédente|Previous step
Aucune question à cette étape.|No question at this step.
Dépassées|Overdue
# échéances|# deadlines
# échéance|# deadline
Aucune échéance enregistrée.|No deadline recorded.
Expiration du certificat BPF : {a}|GMP certificate expiry: {a}
Expiration du document : {a}|Document expiry: {a}
Expiration AMM : {a}|MA expiry: {a}
Fin du mandat : {a}|End of mandate: {a}
Réponse ABREMA : {a}|ABREMA response: {a}
délai fixé par l'ABREMA|deadline set by ABREMA
échéance interne|internal deadline
Janvier|January
Février|February
Mars|March
Avril|April
Mai|May
Juin|June
Juillet|July
Août|August
Septembre|September
Octobre|October
Novembre|November
Décembre|December
Rechercher dans tout le registre|Search the whole register
Produit, référence de courrier, document|Product, letter reference, document
Suivi des dossiers|Dossier follow-up
Registre AMM|MA register
Workflow (# étapes)|Workflow (# steps)
Checklist documentaire|Document checklist
Échanges avec l'autorité|Exchanges with the authority
Questions (queries)|Questions (queries)
Questions|Questions
Paiements|Payments
Décisions / AMM|Decisions / MA
Variations & renouv.|Variations & renewals
Engagements|Commitments
Référentiels|Reference data
Demandeurs|Applicants
Fabricants / sites|Manufacturers / sites
Mandats & contrats|Mandates & contracts
Pays|Country
Liens demandeur ↔ labo|Applicant ↔ laboratory links
Liens produit ↔ fabricant|Product ↔ manufacturer links
Analyses|Analysis
Statistiques|Statistics
Alertes et échéances|Alerts and deadlines
Alertes & échéances|Alerts & deadlines
Contrôles qualité|Quality checks
Rapports|Reports
Portefeuille par laboratoire|Portfolio by laboratory
Administration|Administration
Paramètres & listes|Settings & lists
Accès des utilisateurs|User access
Journal|Log
Import / export|Import / export
Aide|Help
Pilotage|Overview
# dossiers AMM suivis, dont # actifs et # en retard|# MA dossiers tracked, # active and # overdue
# dossier AMM suivi, dont # actif et # en retard|# MA dossier tracked, # active and # overdue
ABREMA – Autorité Burundaise de Régulation des Médicaments à usage humain et des Aliments|ABREMA – Burundi Regulatory Authority for Human Medicines and Foods
Le représentant local est un intermédiaire et coordinateur : les décisions relèvent de l'autorité.|The local representative is an intermediary and coordinator: decisions rest with the authority.
alertes (# en rouge)|alerts (# red)
questions ouvertes|open questions
question ouverte|open question
restant à payer ({a})|remaining to pay ({a})
complétude documentaire moyenne (# dossier avec checklist)|average document completeness (# dossier with checklist)
complétude documentaire moyenne (# dossiers avec checklist)|average document completeness (# dossiers with checklist)
# dossiers sans checklist|# dossiers without checklist
# dossier sans checklist|# dossier without checklist
Créer les checklists|Create the checklists
{a} : tous|{a}: all
Demandeurs actifs|Active applicants
Fabricants (sites)|Manufacturers (sites)
Produits enregistrés|Products recorded
Dossiers (filtrés)|Dossiers (filtered)
En préparation|In preparation
Déposés|Submitted
En évaluation|Under assessment
Approuvés|Approved
Refusés|Refused
Clôturés|Closed
AMM proches expiration|MAs close to expiry
Renouvellements à préparer|Renewals to prepare
Frais totaux ({a})|Total fees ({a})
Montant payé ({a})|Amount paid ({a})
Taux d'approbation|Approval rate
Dossiers par statut réglementaire|Dossiers by regulatory status
Prochaines échéances|Upcoming deadlines
Niveau|Level
Objet|Subject
Rouge|Red
Orange|Orange
Jaune|Yellow
Vert|Green
{a} – dernière activité #|{a} – last activity #
Toutes les alertes|All alerts
Dépôts officiels – # derniers mois|Official submissions – last # months
Questions ouvertes par produit|Open questions by product
Synthèse (horizon de surveillance : # jours)|Summary (monitoring horizon: # days)
Type d'alerte|Alert type
Dossiers incomplets|Incomplete dossiers
Documents manquants|Missing documents
Documents expirés ou proches de l'expiration|Documents expired or close to expiry
Mandats arrivant à échéance|Mandates about to expire
Retards de transmission à l'autorité|Delays in submission to the authority
Questions réglementaires non résolues|Unresolved regulatory questions
Paiements en attente|Pending payments
Dossiers sans mise à jour|Dossiers without update
AMM proches de l'expiration (ou expirées)|MAs close to expiry (or expired)
Variations en attente de décision|Variations awaiting decision
Engagements en retard / à échéance|Commitments overdue / due
Rouge : échéance dépassée · Orange : ≤ # j · Jaune : ≤ # j · Vert : au-delà. Délais internes paramétrables (non officiels).|Red: deadline passed · Orange: ≤ # d · Yellow: ≤ # d · Green: beyond. Configurable internal deadlines (not official).
Type|Type
Réf.|Ref.
Référence|Reference
Jours|Days
Jours restants|Days left
Domaine|Area
# contrôles sur # signalent des anomalies|# checks out of # report anomalies
# contrôle sur # signale des anomalies|# check out of # reports anomalies
Dossiers sans demandeur associé (ou demandeur introuvable)|Dossiers without an applicant (or applicant not found)
Dossiers sans produit identifié|Dossiers without an identified product
Produits sans fabricant identifié|Products without an identified manufacturer
Dossiers dont le fabricant n'est pas identifié|Dossiers whose manufacturer is not identified
Références en double|Duplicate references
Mandats expirés|Expired mandates
Demandeurs sans mandat valide|Applicants without a valid mandate
Documents requis manquants (dossiers en préparation)|Missing required documents (dossiers in preparation)
Documents expirés|Expired documents
Documents marqués « Conforme » mais non reçus|Documents marked "Compliant" but not received
Dates incohérentes dans le registre (ordre chronologique)|Inconsistent dates in the register (chronological order)
Dates incohérentes dans les AMM (expiration avant début)|Inconsistent dates in MAs (expiry before start)
Dossiers dont le paiement est incomplet|Dossiers with incomplete payment
{a} – solde # {b}|{a} – balance # {b}
Dossiers déposés sans référence officielle de dépôt|Dossiers submitted without an official submission reference
AMM accordées sans date d'expiration|MAs granted without an expiry date
AMM accordées sans numéro officiel saisi|MAs granted without an official number
AMM accordées sans lien vers le certificat|MAs granted without a link to the certificate
Dossiers clôturés sans décision documentée|Closed dossiers without a documented decision
Dossiers sans statut réglementaire|Dossiers without a regulatory status
Lignes rattachées à un Dossier ID inexistant|Rows linked to a non-existent Dossier ID
Codes de documents inconnus du catalogue|Document codes not in the catalogue
Produits avec données obligatoires incomplètes|Products with incomplete mandatory data
# champ(s) manquant(s)|# missing field(s)
# champ(s) obligatoire(s) manquant(s)|# mandatory field(s) missing
Produits en doublon possible (nom + dosage + forme)|Possible duplicate products (name + strength + form)
Produits sans fabricant / site lié|Products without a linked manufacturer / site
Produits dont le certificat GMP du fabricant est expiré ou non renseigné|Products whose manufacturer's GMP certificate is expired or not specified
GMP Expiré|GMP Expired
GMP Non renseigné|GMP Not specified
Produits dont les données n'ont pas été revues depuis # mois (ou jamais)|Products whose data has not been reviewed for # months (or never)
Identifiant en double|Duplicate identifier
Dossier {a} inexistant|Dossier {a} does not exist
Rapport général du portefeuille AMM|General report on the MA portfolio
Rapport individuel par demandeur|Individual report by applicant
Rapport individuel par laboratoire|Individual report by laboratory
Produits en cours d'enregistrement|Products being registered
Questions réglementaires ouvertes|Open regulatory questions
AMM accordées|MAs granted
Variations|Variations
# lignes|# rows
# ligne|# row
{a} – situation au #|{a} – status as of #
{a} – situation au # – {b}|{a} – status as of # – {b}
Questions en retard|Overdue questions
Questions ouvertes|Open questions
Étape du workflow atteinte|Workflow step reached
# enregistrements|# records
# enregistrement|# record
Dossier ID|Dossier ID
Référence interne AMM|Internal MA reference
Nom du demandeur|Applicant name
Nom du laboratoire fabricant|Manufacturing laboratory name
Nom commercial|Brand name
DCI|INN
Type de dossier|Dossier type
Date de dépôt officiel|Official submission date
Numéro officiel de dépôt|Official submission number
Statut réglementaire actuel|Current regulatory status
Statut du paiement|Payment status
Niveau d'alerte|Alert level
Prochaine action|Next action
Date limite de la prochaine action|Next action due date
Nouvelle demande|New application
Partiellement payé|Partially paid
Payé|Paid
Non payé|Not paid
En attente|Pending
Aucun frais enregistré|No fee recorded
Checklist non créée|Checklist not created
Cycle Q/R n°|Q&A cycle no.
Module CTD concerné|CTD module concerned
Question de l'autorité|Authority's question
Date de réception|Date received
Date limite effective|Effective due date
Statut effectif (auto)|Effective status (auto)
Transmise au demandeur|Sent to the applicant
Nouvelle question|New question
En attente de réponse|Awaiting reply
Réponse transmise à l'autorité|Reply sent to the authority
Nature de l'écriture|Entry type
Type de frais|Fee type
Montant attendu (+ ajustement)|Expected amount (+ adjustment)
Montant payé (remboursement : montant négatif, exclu du solde)|Amount paid (refund: negative amount, excluded from the balance)
Devise|Currency
Statut de paiement (facture)|Payment status (invoice)
Solde restant (facture, devise de la ligne)|Remaining balance (invoice, row currency)
Frais attendus|Expected fees
Frais de dépôt|Submission fee
Paiement partiel|Partial payment
AMM ID|MA ID
Numéro officiel AMM (à saisir depuis la décision)|Official MA number (enter from the decision)
Date de décision|Decision date
Date d'expiration|Expiry date
Date prévue de renouvellement|Planned renewal date
Accordée|Granted
Type de modification|Type of change
Date de dépôt|Submission date
Jours depuis le dépôt|Days since submission
Renouvellement|Renewal
Paramètres généraux|General settings
Les délais et seuils sont des paramètres INTERNES, non officiels tant que la réglementation applicable n'a pas été vérifiée.|Deadlines and thresholds are INTERNAL settings; they are not official until the applicable regulations have been verified.
Représentant local|Local representative
Pays de réglementation|Regulatory country
Autorité réglementaire concernée|Regulatory authority concerned
Nom de l'utilisateur (journal)|User name (log)
Préfixe des références internes|Prefix of internal references
Devise de référence (consolidation)|Reference currency (consolidation)
Date de référence forcée (vide = aujourd'hui)|Forced reference date (empty = today)
Horizon de surveillance des alertes (jours)|Alert monitoring horizon (days)
Seuil JAUNE : jours restants ≤|YELLOW threshold: days left ≤
Seuil ORANGE : jours restants ≤|ORANGE threshold: days left ≤
Délai interne cible de complétude d'un dossier (j)|Internal target time to complete a dossier (d)
Délai interne de transmission après validation (j)|Internal submission time after validation (d)
Délai d'inactivité d'un dossier actif (j)|Inactivity period of an active dossier (d)
Délai de réponse par défaut aux questions (j)|Default time to answer questions (d)
Avance de préparation des renouvellements (j)|Lead time to prepare renewals (d)
Délai indicatif de décision sur une variation (j)|Indicative decision time for a variation (d)
Enregistrer les paramètres|Save the settings
Listes déroulantes|Drop-down lists
Une valeur par ligne|One value per line
Enregistrer la liste|Save the list
Statuts → phase (KPI) et taux de change|Statuses → phase (KPI) and exchange rates
Statut = Phase (une ligne par statut)|Status = Phase (one line per status)
Devise = valeur en {a} d'une unité (illustratif)|Currency = value of one unit in {a} (illustrative)
Catalogue des documents CTD (#)|CTD document catalogue (#)
Document|Document
Code|Code
Module|Module
Nom du document|Document name
Requis par défaut|Required by default
Description|Description
Formulaire officiel de demande|Official application form
Formulaire de demande d'AMM de l'autorité|Authority's MA application form
Oui|Yes
Non|No
⚠ Non|⚠ No
À confirmer|To be confirmed
Lettre de demande|Application letter
Lettre d'accompagnement adressée à l'autorité|Cover letter addressed to the authority
Lettre de mandat du représentant local|Local representative's mandate letter
Mandat donné au représentant local|Mandate given to the local representative
Procuration / autorisation de représentation|Power of attorney / authorisation to represent
Pouvoir de représentation|Power of representation
Certificat de libre vente (CPP/FSC)|Free sale certificate (CPP/FSC)
Selon exigences applicables|According to applicable requirements
Certificat GMP/BPF (notarié)|GMP certificate (notarised)
Certificat de bonnes pratiques de fabrication|Good manufacturing practice certificate
Autorisation de fabrication|Manufacturing authorisation
Licence/autorisation du site de fabrication|Manufacturing site licence/authorisation
AMM du pays d'origine (notariée)|MA from the country of origin (notarised)
Si applicable|If applicable
Certificat d'enregistrement du demandeur|Applicant's registration certificate
Statut juridique du demandeur|Applicant's legal status
Déclaration du demandeur|Applicant's declaration
Déclaration signée|Signed declaration
Preuve de paiement des frais|Proof of payment of fees
Disponibilité et numéro du document|Availability and document number
Étiquetage|Labelling
Maquettes d'étiquetage|Labelling mock-ups
Notice patient|Patient leaflet
Notice/PIL|Leaflet/PIL
Résumé des caractéristiques du produit (RCP/SmPC)|Summary of product characteristics (SmPC)
RCP|SmPC
Autres documents administratifs|Other administrative documents
Documents divers|Miscellaneous documents
Résumé général du dossier|General dossier summary
Vue d'ensemble CTD|CTD overview
Synthèse de la qualité|Quality summary
Synthèse non clinique|Non-clinical summary
Synthèse clinique|Clinical summary
Composition qualitative et quantitative|Qualitative and quantitative composition
Formule complète|Full formula
Description du procédé de fabrication|Description of the manufacturing process
Procédé et contrôles en cours|Process and in-process controls
Contrôles des matières premières|Controls of raw materials
Spécifications matières premières|Raw material specifications
Spécifications des substances actives (datées et signées)|Active substance specifications (dated and signed)
Spécifications API|API specifications
Certificats d'analyse|Certificates of analysis
CoA substance active et produit fini|CoA for active substance and finished product
Méthodes analytiques|Analytical methods
Descriptions des méthodes|Method descriptions
Validation des méthodes|Method validation
Rapports de validation|Validation reports
Études de stabilité|Stability studies
Données de stabilité|Stability data
Spécifications du produit fini (datées et signées)|Finished product specifications (dated and signed)
Spécifications PF|Finished product specifications
Validation du procédé de fabrication|Manufacturing process validation
Rapports de validation de procédé|Process validation reports
Études de compatibilité|Compatibility studies
Compatibilité contenant/contenu|Container/content compatibility
Données sur les conditionnements|Packaging data
Spécifications des matériaux d'emballage|Packaging material specifications
Documentation des fabricants|Manufacturers' documentation
Dossiers de site/DMF|Site files/DMF
Pharmacologie|Pharmacology
Rapports non cliniques|Non-clinical reports
Pharmacocinétique|Pharmacokinetics
Toxicologie|Toxicology
Études de sécurité|Safety studies
Études cliniques|Clinical studies
Rapports d'études|Study reports
Efficacité|Efficacy
Données d'efficacité|Efficacy data
Sécurité|Safety
Données de sécurité|Safety data
Données de pharmacovigilance|Pharmacovigilance data
PSUR/données PV|PSUR/PV data
Plan de gestion des risques (si applicable)|Risk management plan (if applicable)
PGR/RMP|RMP
Créez un|Create a
code d'accès personnel|personal access code
pour chaque utilisateur. Il|for each user. The user can
consulte|view
sans rien pouvoir modifier.|but cannot change anything.
Équipe {a}|{a} team
: voit tous les laboratoires.|: sees all laboratories.
Un laboratoire|A laboratory
: reçoit uniquement ses propres produits et dossiers. Le filtre est appliqué par le script Google : les données des autres laboratoires ne lui sont jamais envoyées.|: receives only its own products and dossiers. The filter is applied by the Google script: data from other laboratories is never sent to it.
Dans cette version, l'accès se gère avec le bouton Partager de la page. Les codes personnels n'existent que dans la version installable, reliée au Google Sheets.|In this version, access is managed with the page's Share button. Personal codes only exist in the installable version linked to Google Sheets.
Connectez d'abord cet appareil au Google Sheets avec la clé administrateur (Import / export → Synchronisation).|First connect this device to Google Sheets with the administrator key (Import / export → Synchronisation).
Configurer la synchronisation|Set up synchronisation
Réservé à l'administrateur. Cet appareil est en consultation.|Reserved for the administrator. This device is read-only.
Chargement de la liste…|Loading the list…
Impossible de charger la liste : {a}|Unable to load the list: {a}
ID|ID
Nom|Name
Fonction|Position
Voit|Sees
Statut|Status
Créé le|Created on
Dernier accès|Last access
Actif|Active
Révoqué|Revoked
jamais|never
Nouveau code|New code
Révoquer|Revoke
Réactiver|Reactivate
Les codes sont conservés sous forme chiffrée dans l'onglet ACCES du Google Sheets : ils ne peuvent plus être affichés après leur création. En cas d'oubli, attribuez un nouveau code.|Codes are stored in encrypted form in the ACCES tab of the Google Sheets: they cannot be displayed again after creation. If one is forgotten, assign a new code.
Nouveau code pour {a}|New code for {a}
Nouvel utilisateur|New user
Nom et prénom|Last and first name
ex. Responsable réglementaire|e.g. Regulatory affairs manager
Ce que cette personne peut voir|What this person can see
Équipe {a} : tous les laboratoires|{a} team: all laboratories
{a} : ses produits uniquement|{a}: its own products only
Code d'accès personnel (commence par UNI)|Personal access code (starts with UNI)
Code d'accès personnel (commence par DKT)|Personal access code (starts with DKT)
Un code est proposé automatiquement ; vous pouvez le modifier. Il ne sera plus affiché après validation : notez-le ou transmettez-le par le QR code qui suit.|A code is suggested automatically; you can change it. It will not be shown again after validation: write it down or share it with the QR code that follows.
Attribuer ce code|Assign this code
Créer l'accès|Create the access
Le code doit commencer par UNI et comporter au moins # caractères, sans espace.|The code must start with UNI and have at least # characters, without spaces.
Le code doit commencer par DKT et comporter au moins # caractères, sans espace.|The code must start with DKT and have at least # characters, without spaces.
Enregistrement…|Saving…
Choisissez ce que cette personne peut voir.|Choose what this person can see.
le script Google doit d'abord être mis à jour (version #) pour limiter un accès à un laboratoire|the Google script must first be updated (version #) to restrict access to one laboratory
Accès créé pour {a}|Access created for {a}
Code d'accès personnel (consultation seule) :|Personal access code (read-only):
Sur l'appareil du responsable : scannez ce QR code, installez l'application et choisissez un code de verrouillage commençant par UNI. Il sera connecté en consultation, à son nom.|On the user's device: scan this QR code, install the application and choose a lock code starting with UNI. The user will be signed in read-only, under their name.
Sur l'appareil du responsable : scannez ce QR code, installez l'application et choisissez un code de verrouillage commençant par DKT. Il sera connecté en consultation, à son nom.|On the user's device: scan this QR code, install the application and choose a lock code starting with DKT. The user will be signed in read-only, under their name.
Autre méthode : dans l'application du responsable, Import / export → Synchronisation, saisir l'URL du script et ce code comme clé.|Other method: in the user's application, Import / export → Synchronisation, enter the script URL and this code as the key.
⚠ Ce code ne sera plus affiché. Transmettez-le uniquement à {a}.|⚠ This code will not be shown again. Give it only to {a}.
Copier le lien|Copy the link
Copier le code|Copy the code
Terminé|Done
Copié|Copied
Copie impossible|Unable to copy
Lien copié|Link copied
Révoquer l'accès de {a} ? Son code ne fonctionnera plus (l'appareil gardera les données déjà consultées hors connexion).|Revoke {a}'s access? Their code will stop working (the device will keep the data already viewed offline).
Accès révoqué|Access revoked
Accès réactivé|Access reactivated
Échec : {a}|Failed: {a}
Exporter|Export
Le classeur complet (toutes les bases, valeurs calculées et alertes) ou une sauvegarde intégrale réimportable.|The complete workbook (all tables, calculated values and alerts) or a full backup that can be re-imported.
Exporter tout en Excel|Export everything to Excel
Sauvegarde complète (.json)|Full backup (.json)
Importer|Import
Une sauvegarde .json de cette application, ou le classeur|A .json backup from this application, or the workbook
(.xlsx, même structure de feuilles). L'import|(.xlsx, same sheet structure). The import
remplace|replaces
les données actuelles.|the current data.
Choisir un fichier…|Choose a file…
Importer un fichier|Import a file
Synchronisation Google Sheets|Google Sheets synchronisation
Relie ce téléphone au Google Sheets « {a} – Base de synchronisation » : chaque saisie y est envoyée, et les données des autres téléphones sont récupérées à l'ouverture.|Links this phone to the "{a} – Base de synchronisation" Google Sheets: every entry is sent there, and data from other phones is retrieved when the application opens.
URL de l'application Web (Apps Script)|Web app URL (Apps Script)
Clé de synchronisation|Synchronisation key
Enregistrer et tester|Save and test
Récupérer depuis Google Sheets|Retrieve from Google Sheets
Envoyer tout vers Google Sheets|Send everything to Google Sheets
QR code d'installation (autre appareil)|Installation QR code (other device)
Scanner un QR code de connexion|Scan a connection QR code
Dernière synchronisation : {a} · # envoi(s) en attente|Last synchronisation: {a} · # upload(s) pending
Stockage|Storage
Les données sont enregistrées sur ce téléphone|Data is stored on this phone
et synchronisées avec Google Sheets|and synchronised with Google Sheets
Les données sont enregistrées|Data is stored
dans le navigateur de cet appareil|in this device's browser
. Faites régulièrement une sauvegarde .json ; vider le navigateur efface les données.|. Make a .json backup regularly; clearing the browser erases the data.
Changer le code d'accès|Change the access code
Réafficher l'icône Installer|Show the Install icon again
Vider toutes les données|Clear all data
Se repérer|Finding your way
: prochaine échéance et actions à mener.|: next deadline and actions to take.
: une fiche par produit (réponses, parcours, échanges, qualité, dossier).|: one record per product (responses, progress, exchanges, quality, dossier).
: chaque question avance de « À envoyer » à « Clôturée » ; la date est enregistrée automatiquement à chaque étape.|: each question moves from "To send" to "Closed"; the date is recorded automatically at each step.
: toutes les échéances.|: all deadlines.
: les bases du classeur, la recherche générale et l'administration.|: the workbook tables, the general search and administration.
Principes|Principles
L'application reprend le classeur « AMM Regulatory Management System » : chaque entité (demandeur, laboratoire, fabricant/site, produit, dossier, document, échange, question, paiement, décision, variation, mandat, engagement, étape) a son identifiant unique (APP-#, DOS-#…) généré automatiquement. Les valeurs en bleu dans les fiches sont calculées (statuts, délais, soldes, niveaux d'alerte) et se mettent à jour seules.|The application follows the "AMM Regulatory Management System" workbook: each entity (applicant, laboratory, manufacturer/site, product, dossier, document, exchange, question, payment, decision, variation, mandate, commitment, step) has its own automatically generated identifier (APP-#, DOS-#…). The values in blue are calculated (statuses, deadlines, balances, alert levels) and update by themselves.
Le représentant local est un intermédiaire : il ne décide ni n'accepte rien. Les décisions (acceptation, rejet, suspension, approbation) relèvent de l'autorité.|The local representative is an intermediary and neither decides nor accepts anything. Decisions (acceptance, rejection, suspension, approval) rest with the authority.
Ordre de saisie|Order of data entry
① Paramètres (devise, taux, seuils, listes, catalogue CTD, responsables) · ② Pays, demandeurs, laboratoires, fabricants · ③ Produits et liens produit ↔ fabricant · ④ Mandats · ⑤ Dossier dans le Registre AMM · ⑥ Depuis la fiche du dossier : « Créer les # étapes » et « Générer la checklist CTD », puis ajouter échanges, questions, paiements, engagements · ⑦ Décision officielle dans Décisions / AMM.|① Settings (currency, rates, thresholds, lists, CTD catalogue, people in charge) · ② Countries, applicants, laboratories, manufacturers · ③ Products and product ↔ manufacturer links · ④ Mandates · ⑤ Dossier in the MA register · ⑥ From the dossier record: "Create the # steps" and "Generate the CTD checklist", then add exchanges, questions, payments, commitments · ⑦ Official decision in Decisions / MA.
Règles à ne jamais confondre|Rules never to confuse
Réception documentaire ≠ conformité documentaire · Validation interne ≠ acceptation réglementaire · Dépôt ≠ recevabilité ≠ approbation. Les délais des paramètres sont internes et non officiels tant que la réglementation applicable (ABREMA) n'a pas été vérifiée.|Document receipt ≠ document compliance · Internal validation ≠ regulatory acceptance · Submission ≠ admissibility ≠ approval. The deadlines in the settings are internal and not official until the applicable regulations (ABREMA) have been verified.
Historique|History
Ne supprimez pas un échange, un paiement ou une décision : ajoutez une nouvelle ligne (ex. remboursement = montant payé négatif, nature « Remboursement »). Chaque création, modification et suppression est tracée dans le Journal avec le nom d'utilisateur défini dans les paramètres.|Do not delete an exchange, payment or decision: add a new row (e.g. refund = negative amount paid, type "Refund"). Every creation, change and deletion is recorded in the Log with the user name defined in the settings.
Les lignes partageant le même dossier et la même référence de facture forment une facture : le statut (payé, partiel, en retard) se calcule sur l'ensemble. Les montants sont consolidés dans la devise de référence avec les taux des paramètres.|Rows sharing the same dossier and invoice reference form one invoice: the status (paid, partial, overdue) is calculated on the whole. Amounts are consolidated in the reference currency using the rates in the settings.
« Import / export » permet d'exporter tout le registre en Excel et de réimporter le classeur d'origine (mêmes noms de feuilles, données à partir de la ligne #).|"Import / export" lets you export the whole register to Excel and re-import the original workbook (same sheet names, data from row #).
Applicant ID|Applicant ID
Nom officiel du demandeur|Applicant's official name
Type de demandeur|Applicant type
Pays d'établissement|Country of establishment
Statut du partenariat|Partnership status
Nb produits|No. of products
Nb dossiers AMM|No. of MA dossiers
Nb dossiers actifs|No. of active dossiers
Mandat valide ?|Valid mandate?
Laboratoire pharmaceutique|Pharmaceutical laboratory
Statut de certification|Certification status
Expiré|Expired
Valide|Valid
Nom du fabricant|Manufacturer name
Site de fabrication|Manufacturing site
Type d'activité|Type of activity
Nb produits concernés|No. of products concerned
Fabrication produit fini|Finished product manufacturing
Région géographique|Geographical region
Afrique australe|Southern Africa
Afrique centrale|Central Africa
Afrique de l'Est|East Africa
Afrique de l'Ouest|West Africa
Afrique du Nord|North Africa
Amériques|Americas
Asie|Asia
Europe|Europe
Moyen-Orient|Middle East
Océanie|Oceania
Nom du pays|Country name
Code ISO|ISO code
Pays d'origine du produit (nb produits)|Product's country of origin (no. of products)
Pays du fabricant (nb sites)|Manufacturer's country (no. of sites)
Nb dossiers (pays de fabrication)|No. of dossiers (country of manufacture)
Pays du demandeur (nb demandeurs)|Applicant's country (no. of applicants)
Nb produits fabriqués dans ce pays|No. of products made in this country
Inde|India
Suisse|Switzerland
Égypte|Egypt
Belgique|Belgium
Allemagne|Germany
Tanzanie|Tanzania
Ouganda|Uganda
République démocratique du Congo|Democratic Republic of the Congo
Chine|China
États-Unis|United States
Royaume-Uni|United Kingdom
Afrique du Sud|South Africa
Maroc|Morocco
Turquie|Türkiye
Jordanie|Jordan
Italie|Italy
Espagne|Spain
Pays-Bas|Netherlands
Émirats arabes unis|United Arab Emirates
Éthiopie|Ethiopia
Zambie|Zambia
Sénégal|Senegal
Cameroun|Cameroon
Brésil|Brazil
Irlande|Ireland
Indonésie|Indonesia
En cours d'enregistrement|Being registered
Statut du produit|Product status
Dénomination commune internationale (DCI)|International non-proprietary name (INN)
Dosage|Strength
Forme pharmaceutique|Pharmaceutical form
Score de complétude des données|Data completeness score
Anomalies produit|Product anomalies
aucune présentation|no presentation
aucun fabricant / site lié|no linked manufacturer / site
date de revue des données manquante|data review date missing
données non revues depuis plus de # mois|data not reviewed for more than # months
certificat GMP du fabricant expiré|manufacturer's GMP certificate expired
certificat GMP du fabricant non renseigné|manufacturer's GMP certificate not specified
demandeur introuvable|applicant not found
fabricant introuvable|manufacturer not found
laboratoire titulaire introuvable|holder laboratory not found
doublon possible (nom + dosage + forme)|possible duplicate (name + strength + form)
doublon possible|possible duplicate
AMM du pays d'origine expirée|country-of-origin MA expired
AMM locale expirée|local MA expired
Comprimé|Tablet
comprimé|tablet
Gélule|Capsule
gélule|capsule
Sirop|Syrup
sirop|syrup
Suspension injectable|Suspension for injection
suspension injectable|suspension for injection
Solution injectable|Solution for injection
solution injectable|solution for injection
Poudre pour solution|Powder for solution
poudre pour solution|powder for solution
Crème / pommade|Cream / ointment
crème / pommade|cream / ointment
Collyre|Eye drops
collyre|eye drops
Suppositoire|Suppository
suppositoire|suppository
Dispositif / kit|Device / kit
dispositif / kit|device / kit
Autre|Other
autre|other
Orale|Oral
Injectable (IM/IV/SC)|Injectable (IM/IV/SC)
Cutanée|Topical
Ophtalmique|Ophthalmic
Rectale|Rectal
Intra-utérine|Intrauterine
Sans objet|Not applicable
Phase|Phase
Compléments|Additional information
Évaluation|Assessment
Préparation|Preparation
Statut effectif|Effective status
Conforme|Compliant
Non conforme|Non-compliant
Non reçu|Not received
Reçu|Received
En cours de vérification|Being checked
À actualiser|To be updated
Non applicable|Not applicable
Document ID|Document ID
Code du document (catalogue)|Document code (catalogue)
Document requis|Document required
Document reçu|Document received
Statut de conformité|Compliance status
Statut de validité|Validity status
Sans échéance|No expiry
Expire bientôt|Expiring soon
Statut de traitement|Processing status
Clos|Closed
En cours|In progress
Ouvert|Open
Type d'interaction|Interaction type
Date de transmission|Date sent
Objet de la correspondance|Subject of the correspondence
Demande de complément|Request for additional information
Entrant (de l'autorité)|Incoming (from the authority)
Sortant (vers l'autorité)|Outgoing (to the authority)
Interne|Internal
Décision réglementaire|Regulatory decision
Demande d'informations complémentaires – {a}|Request for additional information – {a}
Date limite de paiement|Payment due date
Jours avant expiration|Days before expiry
Date de signature|Signature date
Statut du mandat|Mandate status
Nom du laboratoire|Laboratory name
Ville|City
Nb demandeurs liés|No. of linked applicants
Lien ID|Link ID
Début|Start
Fin|End
Rôle du fabricant|Manufacturer's role
Statut de l'étape|Step status
Étape ID|Step ID
Date de début|Start date
Date de fin|End date
Réception du mandat|Mandate received
Réception du dossier|Dossier received
Vérification interne|Internal check
Validation avant dépôt|Validation before submission
Soumission à l'autorité|Submission to the authority
Évaluation réglementaire|Regulatory assessment
Décision|Decision
Suivi post-AMM|Post-MA follow-up
Action|Action
Modification|Change
Création|Creation
Suppression|Deletion
Date et heure|Date and time
Feuille|Sheet
Enregistrement concerné|Record concerned
Relie ce téléphone au Google Sheets « AMM DKT – Base de synchronisation » : chaque saisie y est envoyée, et les données des autres téléphones sont récupérées à l'ouverture.|Links this phone to the "AMM DKT – Base de synchronisation" Google Sheets: every entry is sent there, and data from other phones is retrieved when the application opens.
{a}, déposé le #|{a}, submitted on #
jours restants, #|days left, #
jour restant, #|day left, #
jours de retard, #|days overdue, #
Prendre une photo|Take a photo
Choisir une photo|Choose a photo
Ajouter une photo|Add a photo
# photos au maximum|# photos maximum
Agrandir la photo # de {a}|Enlarge photo # of {a}
Photo de {a}|Photo of {a}
photo # sur #|photo # of #
Photo suivante|Next photo
Mettre en photo principale|Set as main photo
Photo principale modifiée|Main photo changed
Supprimer cette photo de {a} ?|Delete this photo of {a}?
Photo supprimée|Photo deleted
Photo ajoutée|Photo added
# photos ajoutées|# photos added
# photo(s) ajoutée(s), # au maximum par produit|# photo(s) added, # maximum per product
Préparation de la photo…|Preparing the photo…
Photo non ajoutée : {a}|Photo not added: {a}
cette photo est déjà enregistrée|this photo is already saved
ce format d'image n'est pas lisible sur cet appareil|this image format cannot be read on this device
photo trop lourde|photo too large
image vide|empty image
cet appareil refuse d'enregistrer des images (navigation privée ou mémoire pleine)|this device refuses to store images (private browsing or storage full)
Photos|Photos
Aucune photo.|No photo.
Parcours|Progress
Échanges|Exchanges
Qualité|Quality
Copier la liste pour le laboratoire|Copy the list for the laboratory
Liste copiée|List copied
Copie impossible sur cet appareil|Unable to copy on this device
Ajouter une question|Add a question
Marquer les # questions transmises|Mark the # questions as sent
Le courrier ABREMA n'indique aucun délai : l'échéance affichée est interne.|The ABREMA letter gives no deadline: the deadline shown is internal.
Terminé, le #|Completed, on #
En cours, depuis le #|In progress, since #
À faire|To do
À faire, depuis le #|To do, since #
Bloqué|Blocked
Bloqué, depuis le #|Blocked, since #
Aucun dossier AMM pour ce produit.|No MA dossier for this product.
Ajouter un échange|Add an exchange
Fiche produit complète|Product record complete
La fiche produit est complète.|The product record is complete.
Documents CTD conformes|Compliant CTD documents
Certificat BPF|GMP certificate
Certificat BPF, #|GMP certificate, #
À compléter|To complete
Compléter # champ(s) obligatoire(s) du produit|Complete # mandatory field(s) of the product
Lier ce produit à un fabricant / site|Link this product to a manufacturer / site
Documents CTD|CTD documents
Dossier {i}|Dossier {i}
Produit {i}|Product {i}
Type de procédure|Procedure type
Procédure standard|Standard procedure
Procédure accélérée / abrégée|Accelerated / abridged procedure
Procédure de renouvellement|Renewal procedure
Procédure de variation|Variation procedure
Procédure de transfert|Transfer procedure
Nombre de jours depuis le dépôt|Number of days since submission
Modifier le dossier|Edit the dossier
Fiche complète|Full record
Ajouter un paiement|Add a payment
Saisir la décision|Enter the decision
Créer le dossier AMM|Create the MA dossier
Voie d'administration|Route of administration
Classe thérapeutique|Therapeutic class
Antalgique / antipyrétique|Analgesic / antipyretic
Catégorie réglementaire|Regulatory category
Générique|Generic
Présentation commerciale|Commercial presentation
Pays de fabrication|Country of manufacture
Nom du fabricant du produit fini|Finished product manufacturer
Modifier le produit|Edit the product
La checklist de ce dossier n'est pas encore créée.|The checklist for this dossier has not been created yet.
Créer la checklist (# documents)|Create the checklist (# documents)
Antibiotique|Antibiotic
Mettre à jour le certificat GMP/BPF de {a}|Update the GMP certificate of {a}
Renseigner le certificat GMP/BPF de {a}|Fill in the GMP certificate of {a}
Aucune question de l'ABREMA pour ce produit.|No ABREMA question for this product.
Aucun échange enregistré.|No exchange recorded.
Numéro officiel AMM|Official MA number
Date d'expiration AMM|MA expiry date
Demandeur {i}|Applicant {i}
Fabricant {i}|Manufacturer {i}
Pays {i}|Country {i}
Document {i}|Document {i}
Échange {i}|Exchange {i}
Question {i}|Question {i}
Écriture {i}|Entry {i}
AMM {i}|MA {i}
Variation {i}|Variation {i}
Mandat {i}|Mandate {i}
Laboratoire {i}|Laboratory {i}
Lien {i}|Link {i}
Engagement {i}|Commitment {i}
Étape {i}|Step {i}
Entrée {i}|Entry {i}
Modifier {a}|Edit {a}
Supprimer {a} ?|Delete {a}?
Nouveau – {a}|New – {a}
Demandeur|Applicant
Fabricant|Manufacturer
Échange|Exchange
Question|Question
Écriture|Entry
AMM|MA
Variation|Variation
Mandat|Mandate
Lien|Link
Engagement|Commitment
Entrée|Entry
Nom du responsable réglementaire|Name of the regulatory manager
Date de fin du mandat|Mandate end date
Champs non renseignés : {a}|Fields not filled in: {a}
Valeurs calculées automatiquement|Automatically calculated values
Nb laboratoires liés|No. of linked laboratories
Société commerciale / distributeur|Trading company / distributor
Titulaire d'AMM|MA holder
Importateur|Importer
ONG|NGO
Gérer les choix de la liste|Manage the list options
Adresse complète|Full address
Autre (saisir)…|Other (type)…
Préciser|Specify
Ajouter ce choix à la liste|Add this option to the list
Adresse e-mail|E-mail address
Téléphone|Telephone
Site web|Website
Numéro d'identification fiscale|Tax identification number
Suspendu|Suspended
En négociation|Under negotiation
Date de début de collaboration|Collaboration start date
Référence du contrat ou mandat|Contract or mandate reference
Lien vers le dossier documentaire|Link to the document file
Observations|Remarks
# enregistrement(s)|# record(s)
y font référence et deviendront orphelins. Cette suppression est définitive (elle reste tracée dans le journal).|refer to it and will become orphans. This deletion is permanent (it stays recorded in the log).
Cette suppression est définitive (elle reste tracée dans le journal).|This deletion is permanent (it stays recorded in the log).
y font référence et deviendront orphelins. Bonne pratique : ne pas supprimer un échange, un paiement ou une décision – ajoutez plutôt une nouvelle ligne (ex. remboursement). Cette suppression est définitive (elle reste tracée dans le journal).|refer to it and will become orphans. Good practice: do not delete an exchange, payment or decision – add a new row instead (e.g. refund). This deletion is permanent (it stays recorded in the log).
Bonne pratique : ne pas supprimer un échange, un paiement ou une décision – ajoutez plutôt une nouvelle ligne (ex. remboursement). Cette suppression est définitive (elle reste tracée dans le journal).|Good practice: do not delete an exchange, payment or decision – add a new row instead (e.g. refund). This deletion is permanent (it stays recorded in the log).
Supprimer définitivement|Delete permanently
Fabricant du produit fini|Finished product manufacturer
Certification GMP/BPF (n°)|GMP certification (no.)
Autorité ayant délivré la certification|Authority that issued the certification
Autorité|Authority
Date d'émission|Issue date
Adresse|Address
Fabrication substance active|Active substance manufacturing
Fabrication excipients|Excipient manufacturing
Conditionnement|Packaging
Contrôle qualité|Quality control
Fabricant de substance active|Active substance manufacturer
Fabricant des excipients|Excipient manufacturer
Fabricant du conditionnement primaire|Primary packaging manufacturer
Fabricant du conditionnement secondaire|Secondary packaging manufacturer
Contact réglementaire|Regulatory contact
Lien vers les certificats|Link to the certificates
OMS – Préqualification|WHO – Prequalification
CDSCO (Inde)|CDSCO (India)
FDA de l'État (Inde)|State FDA (India)
BPOM (Indonésie)|BPOM (Indonesia)
NMPA (Chine)|NMPA (China)
EMA / autorité de l'UE|EMA / EU authority
MHRA (Royaume-Uni)|MHRA (United Kingdom)
SAHPRA (Afrique du Sud)|SAHPRA (South Africa)
PIC/S – autre autorité|PIC/S – other authority
Type de produit|Product type
Pays d'origine|Country of origin
Demandeur (Applicant ID)|Applicant (Applicant ID)
Fabricant du produit fini (Manufacturer ID)|Finished product manufacturer (Manufacturer ID)
Date de première création|Date first created
Laboratoire titulaire (Lab ID)|Holder laboratory (Lab ID)
Chaîne du froid requise ?|Cold chain required?
Conditionnement primaire|Primary packaging
Conditionnement secondaire|Secondary packaging
Durée de conservation|Shelf life
Conditions de stockage|Storage conditions
Numéro de lot de référence|Reference batch number
Code ATC|ATC code
N° AMM dans le pays d'origine|MA no. in the country of origin
Date d'expiration AMM pays d'origine|Country-of-origin MA expiry date
Excipients à effet notoire|Excipients with known effect
Code GTIN / EAN principal|Main GTIN / EAN code
Responsable produit|Product manager
Date de dernière revue des données|Date of last data review
Lien vers le dossier produit|Link to the product file
Nb présentations|No. of presentations
Nb procédures|No. of procedures
Nom du laboratoire titulaire|Holder laboratory name
Nb fabricants / sites liés|No. of linked manufacturers / sites
Statut GMP du fabricant du produit fini|GMP status of the finished product manufacturer
Champs obligatoires manquants|Missing mandatory fields
Doublon possible ?|Possible duplicate?
Saisir la donnée concernée|Enter the relevant data
Antalgique|Analgesic
Antipaludique|Antimalarial
Vaccin|Vaccine
Antidiabétique|Antidiabetic
Anti-inflammatoire/Antalgique|Anti-inflammatory/Analgesic
Anti-inflammatoire|Anti-inflammatory
Gastro-entérologie|Gastroenterology
Phytothérapie|Herbal medicine
Antidépresseur|Antidepressant
Hypocholestérolémiants|Cholesterol-lowering agents
Neuroleptique|Neuroleptic
Diagnostic|Diagnostic
Antiallergiques|Antiallergics
Antiémétiques|Antiemetics
Antiépileptiques / anticonvulsivants|Antiepileptics / anticonvulsants
Antiallergiques / antiémétiques|Antiallergics / antiemetics
Dispositif de soin|Care device
Contraception / santé reproductive|Contraception / reproductive health
Supplémentation|Supplementation
Princeps|Originator
Biosimilaire|Biosimilar
Hybride|Hybrid
Prescription obligatoire|Prescription only
Vente libre (OTC)|Over the counter (OTC)
Catégorie|Category
Année|Year
Médicaments chimiques|Chemical medicines
Médicaments biologiques|Biological medicines
Vaccins|Vaccines
Médicaments traditionnels|Traditional medicines
Produits de santé à base de plantes|Herbal health products
Dispositifs médicaux|Medical devices
Produits de diagnostic in vitro|In vitro diagnostic products
Compléments alimentaires|Food supplements
Produits nutritionnels|Nutritional products
Autres produits de santé|Other health products
Blister Alu/PVC|Alu/PVC blister
Blister Alu/Alu|Alu/Alu blister
Blister Alu/PVDC|Alu/PVDC blister
Flacon en verre|Glass bottle
Flacon en PEHD|HDPE bottle
Ampoule en verre|Glass ampoule
Flacon-ampoule (vial)|Vial
Seringue préremplie|Pre-filled syringe
Boîte en carton avec notice|Cardboard box with leaflet
Boîte en carton|Cardboard box
Étui|Carton
Sachet individuel|Individual sachet
Carton d'expédition|Shipping carton
# mois|# months
Ne pas conserver au-dessus de # °C|Do not store above # °C
Entre # °C et # °C (au réfrigérateur)|Between # °C and # °C (refrigerated)
Ne pas congeler|Do not freeze
À conserver à l'abri de la lumière|Protect from light
À conserver à l'abri de l'humidité|Protect from moisture
À conserver dans l'emballage d'origine|Store in the original packaging
Ne pas conserver au-dessus de # °C, à l'abri de la lumière et de l'humidité|Do not store above # °C, protect from light and moisture
Référence du demandeur (Applicant ID)|Applicant reference (Applicant ID)
Référence du laboratoire fabricant (Lab ID)|Manufacturing laboratory reference (Lab ID)
Avancement du workflow|Workflow progress
Créer les # étapes manquantes|Create the # missing steps
Générer la checklist CTD (# documents)|Generate the CTD checklist (# documents)
Complétude documentaire|Document completeness
Solde à payer ({a})|Balance to pay ({a})
Depuis le dépôt|Since submission
Catégorie du produit|Product category
Taux de complétude documentaire|Document completeness rate
Statut de complétude|Completeness status
Incomplet|Incomplete
Complet|Complete
Montant des frais réglementaires (devise de réf.)|Regulatory fees (reference currency)
Montant payé (devise de réf.)|Amount paid (reference currency)
Solde restant (devise de réf.)|Remaining balance (reference currency)
Date de paiement (dernière)|Payment date (latest)
Dossier actif ?|Active dossier?
Dernière activité enregistrée (auto)|Last recorded activity (auto)
En retard ?|Overdue?
Année du dossier|Dossier year
Transfert|Transfer
Date de réception du mandat|Mandate received on
Date de réception du dossier initial|Initial dossier received on
Date de début de vérification|Check started on
Date de validation interne|Internal validation date
Date de transmission à l'autorité|Date sent to the authority
Mandat reçu|Mandate received
Prêt pour dépôt|Ready for submission
Déposé|Submitted
Recevabilité confirmée|Admissibility confirmed
Approuvé|Approved
Refusé|Refused
Clôturé|Closed
Retiré par le demandeur|Withdrawn by the applicant
Responsable du suivi|Follow-up manager
Module CTD|CTD module
Version|Version
Langue|Language
Français|French
Anglais|English
Responsable de la vérification|Person in charge of the check
Lien hypertexte vers le fichier|Link to the file
Date de dernière vérification|Date of last check
Référence officielle du dossier|Official dossier reference
Jours de traitement|Processing days
Dépôt initial|Initial submission
Accusé de réception|Acknowledgement of receipt
Question technique|Technical question
Question administrative|Administrative question
Demande de clarification|Request for clarification
Notification d'évaluation|Assessment notification
Inspection|Inspection
Notification de paiement|Payment notification
Autre correspondance|Other correspondence
Sens|Direction
Nature de la demande|Nature of the request
Demande d'informations complémentaires|Request for additional information
Documents manquants après screening|Documents missing after screening
Réponse à une demande de compléments|Reply to a request for additional information
Dépôt / soumission du dossier|Dossier submission
Demande de paiement des frais|Request for payment of fees
Confirmation de paiement|Payment confirmation
Notification de décision (AMM / refus)|Decision notification (MA / refusal)
Demande d'échantillons|Request for samples
Demande de mandat / documents légaux|Request for mandate / legal documents
Relance / suivi du dossier|Reminder / dossier follow-up
Convocation / réunion|Invitation / meeting
Variation / renouvellement|Variation / renewal
Observations de l'autorité|Authority's remarks
Document concerné|Document concerned
Dossier d'AMM (CTD)|MA dossier (CTD)
Formulaire de demande|Application form
Résumé des caractéristiques du produit (RCP)|Summary of product characteristics (SmPC)
Notice patient (PIL)|Patient information leaflet (PIL)
Étiquetage / emballages|Labelling / packaging
Certificat BPF/GMP|GMP certificate
Certificat d'AMM du pays d'origine|Country-of-origin MA certificate
Certificat de produit pharmaceutique (CPP)|Certificate of pharmaceutical product (CPP)
Mandat / lettre d'autorisation|Mandate / letter of authorisation
Bordereau de paiement|Payment slip
Échantillons|Samples
Action demandée au demandeur|Action requested from the applicant
Responsable de l'action|Person in charge of the action
Date de transmission au demandeur|Date sent to the applicant
Date de réception de la réponse|Date reply received
Date de réponse à l'autorité|Date of reply to the authority
Lien vers la correspondance|Link to the correspondence
Commentaires|Comments
Référence de la correspondance (Interaction ID)|Correspondence reference (Interaction ID)
Date limite de réponse|Reply due date
Documents complémentaires requis|Additional documents required
Statut de résolution|Resolution status
Question ouverte ?|Open question?
Nombre de jours de traitement|Number of processing days
Hors CTD|Outside CTD
Responsable de la réponse|Person in charge of the reply
Référence de facture|Invoice reference
Taux vers devise de réf.|Rate to reference currency
Attendu (devise de réf.)|Expected (reference currency)
Payé (devise de réf.)|Paid (reference currency)
Paiement|Payment
Remboursement|Refund
Ajustement|Adjustment
Frais d'évaluation|Assessment fee
Frais d'analyse|Testing fee
Frais d'inspection|Inspection fee
Frais de renouvellement|Renewal fee
Frais de variation|Variation fee
Autres frais|Other fees
Date de paiement|Payment date
Référence de transaction|Transaction reference
Bénéficiaire|Payee
Ministère de la Santé Publique|Ministry of Public Health
Laboratoire national de contrôle qualité|National quality control laboratory
OBR (Office Burundais des Recettes)|OBR (Burundi Revenue Authority)
Justificatif de paiement|Proof of payment
Date de délivrance|Date issued
Date de début de validité|Validity start date
Titulaire de l'AMM|MA holder
Statut de l'AMM|MA status
Durée de validité (années)|Validity period (years)
Fabricant autorisé|Authorised manufacturer
Sites de fabrication autorisés|Authorised manufacturing sites
Présentations autorisées|Authorised presentations
Conditions particulières|Special conditions
Refusée|Refused
Suspendue|Suspended
Retirée|Withdrawn
Expirée|Expired
En renouvellement|Under renewal
Lien vers le certificat|Link to the certificate
Dossier ID (procédure liée)|Dossier ID (related procedure)
Date de demande du titulaire|Holder's request date
Variation administrative|Administrative variation
Variation de qualité|Quality variation
Variation de sécurité|Safety variation
Variation d'efficacité|Efficacy variation
Modification du fabricant|Change of manufacturer
Modification du site de fabrication|Change of manufacturing site
Modification de composition|Change of composition
Modification du conditionnement|Change of packaging
Modification du titulaire|Change of holder
Transfert d'AMM|MA transfer
Justification|Justification
Date de réception des documents|Date documents received
Référence officielle|Official reference
Complément demandé|Additional information requested
Approuvée|Approved
Nouvelle date d'expiration (si applicable)|New expiry date (if applicable)
Documents justificatifs|Supporting documents
Laboratoire (Lab ID)|Laboratory (Lab ID)
Date de prise d'effet|Effective date
Date d'alerte de renouvellement|Renewal alert date
Produits concernés|Products concerned
Étendue du mandat|Scope of the mandate
Territoire concerné|Territory concerned
Burundi et pays de l'EAC|Burundi and EAC countries
Afrique subsaharienne|Sub-Saharan Africa
Exclusivité éventuelle|Exclusivity, if any
Conditions financières|Financial terms
Résilié|Terminated
Document contractuel|Contract document
Contact|Contact
Justificatif (lien)|Supporting document (link)
Partie responsable|Responsible party
Action attendue|Expected action
Date de l'engagement|Commitment date
Date de clôture|Closing date
Fabricant principal ?|Main manufacturer?
Produit fini|Finished product
Substance active|Active substance
Excipient|Excipient
Laboratoire national|National laboratory
Accès en consultation|Read-only access
Accès en consultation : seul l'administrateur peut modifier|Read-only access: only the administrator can make changes
Accès en consultation : seul l'administrateur peut modifier la base|Read-only access: only the administrator can change the database
Non accessible en consultation|Not available in read-only access
consultation uniquement|read-only
⚠ introuvable|⚠ not found
introuvable|not found
⚠ Demandeur introuvable|⚠ Applicant not found
⚠ Produit introuvable|⚠ Product not found
⚠ Fabricant non identifié|⚠ Manufacturer not identified
⚠ Dates incohérentes|⚠ Inconsistent dates
⚠ Dépôt sans n° officiel|⚠ Submission without official no.
Choisir le demandeur du dossier|Choose the dossier's applicant
Choisir le produit du dossier|Choose the dossier's product
Renseigner le fabricant du produit|Fill in the product's manufacturer
Corriger les dates (constitution ≤ validation ≤ transmission ≤ dépôt)|Correct the dates (compilation ≤ validation ≤ transmission ≤ submission)
Saisir la référence officielle de dépôt|Enter the official submission reference
Saisir le statut réglementaire|Enter the regulatory status
Non soumis|Not submitted
Choisir un demandeur valide|Choose a valid applicant
Choisir un fabricant valide|Choose a valid manufacturer
Choisir un laboratoire titulaire valide|Choose a valid holder laboratory
Vérifier le doublon possible (nom, dosage, forme)|Check the possible duplicate (name, strength, form)
Enregistrer un mandat valide pour ce demandeur|Record a valid mandate for this applicant
Mettre à jour le certificat GMP/BPF|Update the GMP certificate
Renseigner le certificat GMP/BPF|Fill in the GMP certificate
{a} – validé le #, non transmis|{a} – validated on #, not sent
{a} – préparer le renouvellement|{a} – prepare the renewal
(sans statut)|(no status)
(hors liste)|(not in the list)
Créer la checklist CTD (# documents, statut « Non reçu ») pour # dossier(s) qui n'en ont pas ? Vous cocherez ensuite les documents reçus et conformes dans chaque dossier.|Create the CTD checklist (# documents, status "Not received") for # dossier(s) without one? You will then tick the documents received and compliant in each dossier.
Créer la checklist CTD (# documents, statut « Non reçu ») pour {a} ?|Create the CTD checklist (# documents, status "Not received") for {a}?
Toutes les checklists existent déjà|All checklists already exist
Création de # lignes de checklist…|Creating # checklist rows…
# documents de checklist créés pour # dossier(s)|# checklist documents created for # dossier(s)
Création partielle : {a}|Partially created: {a}
# étape(s) créée(s)|# step(s) created
Les # étapes existent déjà|The # steps already exist
# document(s) ajouté(s)|# document(s) added
La checklist est déjà complète|The checklist is already complete
Ce choix existe déjà|This option already exists
Enregistrement impossible : {a}|Unable to save: {a}
Enregistrement introuvable|Record not found
Enregistrement {a} introuvable.|Record {a} not found.
Formulaire vide|Empty form
Créé : {a}|Created: {a}
Enregistré : {a}|Saved: {a}
Enregistré|Saved
Échec de l'enregistrement : {a}|Saving failed: {a}
Supprimé|Deleted
Paramètres enregistrés|Settings saved
Liste enregistrée|List saved
Téléchargement annulé|Download cancelled
Bibliothèque Excel indisponible (hors ligne ?)|Excel library unavailable (offline?)
bibliothèque Excel indisponible|Excel library unavailable
⚠ Complétez le(s) champ(s) en rouge : {a}.|⚠ Complete the field(s) in red: {a}.
ce fichier est un export de consultation, il ne se réimporte pas. Utilisez la sauvegarde complète .json ou le classeur d'origine|this file is a read-only export and cannot be re-imported. Use the full .json backup or the original workbook
fichier non reconnu|file not recognised
Lecture…|Reading…
Remplacer les données actuelles par # enregistrement(s) de « {a} » ?|Replace the current data with # record(s) from "{a}"?
# enregistrement(s) importé(s).|# record(s) imported.
# enregistrements importés|# records imported
Import… #|Import… #
Import envoyé vers Google Sheets|Import sent to Google Sheets
Import local OK – envoi Google Sheets en échec : {a}|Local import OK – sending to Google Sheets failed: {a}
Import impossible : {a}|Unable to import: {a}
Icône Installer réaffichée|Install icon shown again
Remplacer toutes les données par celles du classeur d'origine (COSMOS, #) ? Les modifications faites depuis dans l'application seront perdues.|Replace all data with the data from the original workbook (COSMOS, #)? Changes made since in the application will be lost.
Remplacer toutes les données par celles du classeur d'origine (DKT, #) ? Les modifications faites depuis dans l'application seront perdues.|Replace all data with the data from the original workbook (DKT, #)? Changes made since in the application will be lost.
Données d'origine rechargées|Original data reloaded
Vider TOUTES les données (les paramètres et listes sont conservés) ? Pensez à exporter une sauvegarde avant.|Clear ALL data (settings and lists are kept)? Remember to export a backup first.
Données vidées|Data cleared
Données chargées|Data loaded
Statut : {a} → {b}|Status: {a} → {b}
Statut : {a}|Status: {a}
{a} : transmission enregistrée|{a}: forwarding recorded
Enregistrer la transmission à {a} des # questions de {b} ?|Record that the # questions on {b} were sent to {a}?
Enregistrer la transmission au laboratoire des # questions de {b} ?|Record that the # questions on {b} were sent to the laboratory?
session changée|session changed
réponse inattendue|unexpected response
Google demande une connexion : réglez « Qui a accès » sur « Tout le monde » puis redéployez|Google is asking for a sign-in: set "Who has access" to "Anyone" and redeploy
le script déployé ne contient pas le code AMM : collez-le, enregistrez, puis Gérer les déploiements → Nouvelle version|the deployed script does not contain the AMM code: paste it, save, then Manage deployments → New version
le script n'est pas autorisé : exécutez la fonction « autoriser » dans Apps Script|the script is not authorised: run the "autoriser" function in Apps Script
erreur du script|script error
synchronisation non configurée|synchronisation not set up
Envoi en attente impossible : {a}|Unable to send pending changes: {a}
La base Google est vide : utilisez « Envoyer tout »|The Google database is empty: use "Send everything"
# enregistrement(s) récupéré(s)|# record(s) retrieved
Synchronisation impossible : {a}|Unable to synchronise: {a}
Appareil connecté au registre partagé|Device connected to the shared register
Test de connexion…|Testing the connection…
Connecté à « {a} » (administrateur). Récupération…|Connected to "{a}" (administrator). Retrieving…
Connecté à « {a} » (consultation). Récupération…|Connected to "{a}" (read-only). Retrieving…
Remplacer les données de ce téléphone par celles du Google Sheets ?|Replace the data on this phone with the Google Sheets data?
Remplacer le contenu du Google Sheets par les données de ce téléphone ?|Replace the Google Sheets content with the data on this phone?
Google Sheets mis à jour|Google Sheets updated
Application installée sur cet appareil|Application installed on this device
Installation en cours…|Installing…
Configurez d'abord la synchronisation Google Sheets|First set up Google Sheets synchronisation
Générateur de QR code indisponible|QR code generator unavailable
Seul l'administrateur peut générer un QR code|Only the administrator can generate a QR code
Lecteur de QR code indisponible|QR code reader unavailable
Accès à la caméra refusé ou impossible. Scannez plutôt le code avec l'appareil photo du téléphone.|Camera access refused or impossible. Scan the code with the phone's camera instead.
Appareil connecté – récupération des données…|Device connected – retrieving data…
Ce QR code n'est pas un code de connexion AMM UNI PHARMA.|This QR code is not a MA UNI PHARMA connection code.
Ce QR code n'est pas un code de connexion AMM DKT.|This QR code is not a MA DKT connection code.
cet appareil n'est pas encore relié au Google Sheets {a}. Scannez le QR code fourni par l'administrateur.|this device is not linked to the {a} Google Sheets yet. Scan the QR code provided by the administrator.
Requête illisible|Unreadable request
Clé de synchronisation invalide|Invalid synchronisation key
Action inconnue|Unknown action
Nom de l'utilisateur manquant|User name missing
Laboratoire introuvable dans le Google Sheets : utilisez d'abord « Envoyer tout vers Google Sheets »|Laboratory not found in the Google Sheets: first use "Send everything to Google Sheets"
Le code doit comporter au moins # caractères|The code must have at least # characters
Ce code est déjà utilisé comme clé du script|This code is already used as a script key
Ce code est déjà attribué à un autre responsable|This code is already assigned to another user
Ce code est déjà attribué|This code is already assigned
Responsable introuvable|User not found
Statut d'accès|Access status
Registre affiché|Register shown
Gérer|Manage
Verrouiller|Lock
Registre AMM {a}|MA register – {a}
Saisissez votre code d'accès. Il commence par {a}.|Enter your access code. It starts with {a}.
Saisissez votre code d'accès : il ouvre le registre auquel vous avez droit.|Enter your access code: it opens the register you are entitled to.
Créer un accès administrateur|Create an administrator access
Code non reconnu. Vérifiez les majuscules et le début du code.|Code not recognised. Check the capital letters and the start of the code.
Aucun accès administrateur sur cet appareil : créez-le d'abord.|No administrator access on this device: create it first.
Icône de l'application|Application icon
Ouvrez cette page dans|Open this page in
ou|or
Touchez|Tap
Touchez le menu|Tap the menu
Partager|Share
(le carré avec une flèche vers le haut).|(the square with an upward arrow).
, en haut à droite.|, at the top right.
Choisissez|Choose
Sur l'écran d'accueil|Add to Home Screen
Ajouter à l'écran d'accueil|Add to Home screen
, puis|, then
Cliquez sur l'icône d'installation, à droite de la barre d'adresse.|Click the installation icon, to the right of the address bar.
Sinon, ouvrez le menu du navigateur et choisissez|Otherwise, open the browser menu and choose
Cette icône s'ajoutera à votre écran d'accueil. L'application s'ouvrira en plein écran, même sans connexion.|This icon will be added to your home screen. The application will open full screen, even offline.
Elle est déjà installée|It is already installed
Non connecté|Not signed in
code demandé|code required
Non connecté, code demandé|Not signed in, code required
Première ouverture sur cet appareil|First time on this device
D'où vient ce code ?|Where does this code come from?
Je choisis ce code pour cet appareil|I am choosing this code for this device
L'administrateur me l'a remis|The administrator gave it to me
consultation seule|read-only
depuis #|since #
peut modifier|can edit
cet appareil|this device
sans nom|no name
code de cet appareil|code of this device
Espaces de cet appareil|Registers on this device
Retirer un espace le masque ici. Ses données ne sont pas effacées.|Removing a register hides it here. Its data is not erased.
Retirer|Remove
Ajouter un espace avec un code|Add a register with a code
Ajouter un espace|Add a register
Saisissez le code de l'autre registre.|Enter the code of the other register.
Accès administrateur|Administrator access
Un seul code ouvrira ensuite DKT et UNI PHARMA, avec une page d'accueil pour les gérer.|A single code will then open DKT and UNI PHARMA, with a home page to manage them.
Votre code {a} (code de cet appareil ou clé administrateur)|Your {a} code (code of this device or administrator key)
Nouveau code administrateur, commençant par ADMIN|New administrator code, starting with ADMIN
Confirmer ce code|Confirm this code
Le code doit commencer par ADMIN (en majuscules) et compter au moins # caractères, sans espace.|The code must start with ADMIN (capital letters) and have at least # characters, without spaces.
Les deux codes administrateur ne correspondent pas.|The two administrator codes do not match.
Code administrateur incorrect.|Incorrect administrator code.
Ouverture…|Opening…
Ouverture des deux registres…|Opening both registers…
Vérification du code {a}…|Checking the {a} code…
ce code ne donne que la consultation|this code only gives read-only access
application inaccessible, vérifiez la connexion|application unavailable, check your connection
nouveau code demandé par l'application : ouvrez d'abord ce registre seul|the application requires a new code: first open this register on its own
pas de réponse|no response
Si {a} n'a encore jamais été ouvert sur cet appareil, vous pouvez y enregistrer ce code.|If {a} has never been opened on this device, you can save this code there.
Enregistrer ce code pour {a}|Save this code for {a}
Accueil|Home
DKT et UNI PHARMA|DKT and UNI PHARMA
Accueil administrateur|Administrator home
Accès administrateur créé. Notez bien votre code : il ne peut pas être récupéré.|Administrator access created. Write down your code: it cannot be recovered.
DKT et UNI PHARMA restent deux registres séparés.|DKT and UNI PHARMA remain two separate registers.
Représentant local : {a}, # laboratoires représentés|Local representative: {a}, # laboratories represented
Représentant local : {a}, # laboratoire représenté|Local representative: {a}, # laboratory represented
question ABREMA en retard|ABREMA question overdue
questions ABREMA en retard|ABREMA questions overdue
question ABREMA en attente|ABREMA question pending
Aucune donnée sur cet appareil|No data on this device
Synchronisé avec Google Sheets|Synchronised with Google Sheets
Google Sheets non relié|Google Sheets not linked
Dernière synchronisation en échec|Last synchronisation failed
Ouvrir le registre {a}|Open the {a} register
Import et synchronisation|Import and synchronisation
Changer le code administrateur|Change the administrator code
Supprimer cet accès|Delete this access
Confirmer la suppression de cet accès|Confirm deletion of this access
AMM UNI PHARMA|MA UNI PHARMA
AMM DKT|MA DKT
Modification {a}|Change: {a}
Un|An
fichier d'ajout|add-on file
(.json) complète le registre sans rien remplacer.|(.json) adds to the register without replacing anything.
Rien n'est remplacé : les fiches existantes sont conservées.|Nothing is replaced: existing records are kept.
Fiches à ajouter|Records to add
Fiches à compléter|Records to complete
Déjà enregistrées, ignorées|Already recorded, skipped
Ajouter au registre|Add to the register
Tout le contenu de ce fichier est déjà dans le registre|Everything in this file is already in the register
# fiche(s) ajoutée(s)|# record(s) added
ce fichier est destiné au registre {a}|this file is intended for the {a} register
fiche introuvable dans le registre : {a}|record not found in the register: {a}
Saisissez votre code d'accès. Il commence par {a}, ou par ADMIN pour les deux registres.|Enter your access code. It starts with {a}, or with ADMIN for both registers.
Ajout en cours…|Adding…
base partagée injoignable, rien n’a été ajouté. Vérifiez Internet puis recommencez|shared database unreachable, nothing was added. Check the Internet connection and try again
· # fiche(s)|· # record(s)
tous les laboratoires|all laboratories
Abonnement et paiement|Subscription and payment
État de l’option|Option status
Activée|Enabled
Désactivée|Disabled
Aucun utilisateur ne voit cette option. Les réglages ci-dessous sont gardés sur cet appareil jusqu’à l’activation.|No user can see this option. The settings below are kept on this device until it is enabled.
L’équipe voit le rappel sur le tableau de bord à l’approche de l’échéance. Les laboratoires ne voient rien.|The team sees the reminder on the dashboard as the due date approaches. Laboratories see nothing.
Réglages|Settings
Vendeur (nom sur la facture)|Seller (name on the invoice)
Nom de la formule|Plan name
Mise en service (une seule fois)|Set-up fee (one-off)
Montant de l’abonnement|Subscription amount
Par mois|Per month
Par an|Per year
Fin de l’abonnement en cours|End of current subscription
Rappel avant l’échéance (jours)|Reminder before the due date (days)
Lien de paiement en ligne (https://…)|Online payment link (https://…)
Moyens de paiement, un par ligne : nom ; code marchand ou compte ; titulaire|Payment methods, one per line: name ; merchant code or account ; holder
Lumicash ; code marchand ; titulaire|Lumicash ; merchant code ; holder
Consigne au client (facultatif)|Instructions to the client (optional)
N’inscrivez ici ni mot de passe, ni code PIN, ni clé secrète du prestataire.|Do not enter any password, PIN or secret key from the provider here.
Enregistrer les réglages|Save settings
Réglages enregistrés|Settings saved
Aperçu : non visible par les utilisateurs|Preview: not visible to users
Échéance à définir|Due date to be set
Abonnement échu depuis # jour(s)|Subscription overdue by # day(s)
Abonnement à renouveler aujourd’hui|Subscription due for renewal today
Abonnement à renouveler dans # jour(s)|Subscription due for renewal in # day(s)
Montant|Amount
Référence à indiquer|Reference to quote
à définir|to be set
Payer en ligne|Pay online
Copier les instructions|Copy instructions
Activation|Activation
Les réglages sont complets.|The settings are complete.
Il manque : {a}.|Missing: {a}.
Il manque : {a}|Missing: {a}
le nom du vendeur|the seller’s name
le montant|the amount
la date de fin|the end date
au moins un moyen de paiement|at least one payment method
Activer l’option…|Enable the option…
Désactiver|Disable
Paiement reçu|Payment received
Paiement reçu, prolonger|Payment received, extend
Paiements enregistrés|Recorded payments
Option activée|Option enabled
Option désactivée|Option disabled
Abonnement prolongé|Subscription extended
Le lien de paiement doit commencer par https://|The payment link must start with https://
Base partagée injoignable : option non activée|Shared database unreachable: option not enabled
Le script Google doit d’abord être mis à jour (version 4). Option non activée.|The Google script must be updated first (version 4). Option not enabled.
Après avoir vérifié le paiement sur votre compte, prolongez l’abonnement jusqu’au {a}.|After checking the payment in your account, extend the subscription to {a}.
Activer l’abonnement et le paiement ? L’équipe verra le rappel sur le tableau de bord à l’approche de l’échéance.|Enable subscription and payment? The team will see the reminder on the dashboard as the due date approaches.
Désactiver l’abonnement et le paiement ? Le rappel disparaît pour tous les utilisateurs.|Disable subscription and payment? The reminder disappears for all users.
Confirmez-vous avoir reçu {a}, référence {b} ?|Do you confirm receipt of {a}, reference {b}?
Période|Period
Gestion des autorisations de mise sur le marché|Marketing Authorization Management
# % du registre|# % of the register
aucun retard|none overdue
réponse à remettre|reply due
# en rouge|# in red
aucune en rouge|none in red
# alerte|# alert
# alertes|# alerts
échéance le #|deadline #
Tout afficher (#)|Show all (#)
Réduire la liste|Show fewer
Voir les produits|View products
Voir les réponses|View responses
Voir les décisions|View decisions
Voir les alertes|View alerts
Questions de l’ABREMA|ABREMA questions
Regrouper les questions|Group the questions
Par étape|By stage
Par produit|By product
Autre statut|Other status
Aucune question ouverte.|No open question.
AMM en vigueur dans le temps|MAs in force over time
Aucune décision d’AMM enregistrée pour le moment.|No MA decision recorded yet.
# AMM valides aujourd’hui.|# MAs valid today.
# AMM valide aujourd’hui.|# MA valid today.
# AMM à renouveler avant le #.|# MAs to renew before #.
Aujourd’hui : # AMM|Today: # MAs
Expirations à préparer|Upcoming expiries
# AMM obtenues|# MAs granted
# AMM obtenue|# MA granted
# AMM à renouveler|# MAs to renew
Rien à signaler.|Nothing to report.
dossiers|dossiers
dossier|dossier
janv. #|Jan #
févr. #|Feb #
mars #|Mar #
avril #|Apr #
mai #|May #
juin #|Jun #
juil. #|Jul #
août #|Aug #
sept. #|Sep #
oct. #|Oct #
nov. #|Nov #
déc. #|Dec #
Registre de cet appareil|Register on this device
Retirer ce registre le masque ici. Ses données ne sont pas effacées.|Removing this register hides it here. Its data are not deleted.
Dossiers par statut|Dossiers by status
Question de l'autorité (anglais)|Authority's question (English)
Documents complémentaires requis (anglais)|Additional documents required (English)
Commentaires (anglais)|Comments (English)
Traduction anglaise à refaire|English translation to be redone
Réf. {a} du {b}|Ref. {a} of {b}
Centre de notifications|Notification centre
Centre de notifications, # alertes non lues|Notification centre, # unread alerts
Centre de notifications, # alerte non lue|Notification centre, # unread alert
# alertes non lues|# unread alerts
# alerte non lue|# unread alert
# alertes non lues, dont # critiques|# unread alerts, including # critical
# alertes non lues, dont # critique|# unread alerts, including # critical
# alerte non lue, dont # critique|# unread alert, including # critical
Critique|Critical
Critiques|Critical
Importante|Important
Importantes|Important
Normale|Normal
Normales|Normal
# non lue|# unread
# non lues|# unread
tout est lu|all read
Non lue|Unread
Non lues|Unread
Résolue|Resolved
Filtrer les notifications|Filter notifications
Rechercher une notification|Search notifications
Produit, nature, référence|Product, type, reference
Tout marquer comme lu|Mark all as read
Marquer comme lue|Mark as read
Marquer comme lues|Mark as read
Marquer # alertes comme lues ?|Mark # alerts as read?
Marquer # alerte comme lue ?|Mark # alert as read?
Alertes calculées sur cet appareil.|Alerts calculated on this device.
Alertes calculées sur cet appareil. Pour les partager entre les appareils, ajoutez le fichier « Alertes » dans Apps Script.|Alerts calculated on this device. To share them between devices, add the “Alertes” file in Apps Script.
Connexion interrompue : les dernières alertes reçues restent affichées.|Connection lost: the latest alerts received are still shown.
Mise à jour automatique toutes les # secondes, sur tous vos appareils.|Updated automatically every # seconds, on all your devices.
# élément|# item
# éléments|# items
échéance le #, dans # jours|due # (in # days)
échéance le #, dans # jour|due # (in # day)
échéance le #, # jours de retard|due # (# days overdue)
échéance le #, # jour de retard|due # (# day overdue)
échéance le #, aujourd'hui|due # (today)
échéance le #, réglée|due # (settled)
Reçue le # à #|Received on # at #
Relancée le # à #|Raised again on # at #
Résolue le # à #|Resolved on # at #
# à #|# at #
Concerne :|Concerns:
Afficher la suite (#)|Show more (#)
Aucune alerte non lue.|No unread alerts.
Aucune notification pour ce filtre.|No notifications for this filter.
Liste détaillée des échéances|Detailed list of deadlines
Journal technique|Technical log
Journal technique des alertes|Technical log of alerts
Envoyer une alerte de test|Send a test alert
Alerte de test envoyée|Test alert sent
Alerte de test demandée par l'administrateur|Test alert requested by the administrator
Envoi impossible : {a}|Could not send: {a}
# alerte critique|# critical alert
# alertes critiques|# critical alerts
À traiter sans attendre. Un rappel s'affichera tant qu'elles ne sont pas lues.|Needs action now. A reminder will appear until these alerts are read.
# autre dans le centre de notifications.|# more in the notification centre.
# autres dans le centre de notifications.|# more in the notification centre.
Voir toutes les alertes|View all alerts
Me le rappeler plus tard|Remind me later
# nouvelles alertes importantes|# new important alerts
Alerte importante|Important alert
Dossier incomplet|Incomplete dossier
Document à renouveler|Document to renew
Mandat à renouveler|Mandate to renew
Dossier validé, non transmis|Dossier validated, not submitted
Réponse attendue par l'autorité|Response expected by the authority
Paiement en attente|Payment pending
Dossier sans mise à jour|Dossier without update
Expiration d'AMM|MA expiry
Renouvellement à préparer|Renewal to prepare
Variation en attente|Variation pending
Engagement à échéance|Commitment due
Échantillons à surveiller|Samples to monitor
Action prévue|Planned action
Certificat BPF à renouveler|GMP certificate to renew
AMM du pays d'origine à renouveler|MA in the country of origin to renew
Échéance à renseigner|Deadline to enter
Nouvelle question de l'autorité|New question from the authority
Nouvel échange avec l'autorité|New correspondence with the authority
Décision de l'autorité|Decision of the authority
Changement de statut du dossier|Dossier status change
Avancement des questions|Progress of questions
Alerte de test|Test alert
Nouveau dossier|New dossier
Échantillons périmés, en retard ou proches de la péremption|Samples expired, overdue or close to expiry
Actions prévues à échéance|Planned actions due
Certificats BPF expirés ou proches de l'expiration|GMP certificates expired or close to expiry
AMM du pays d'origine expirées ou proches de l'expiration|Country-of-origin MAs expired or close to expiry
Suivis sans échéance renseignée|Items with no deadline entered
date de réception du dossier initial à renseigner|date of receipt of the initial dossier to be entered
fin du mandat|end of mandate
prochaine action|next action
échantillons demandés, non reçus|samples requested, not received
Alertes en cours|Active alerts
Transmises à tous les comptes concernés|Delivered to all accounts concerned
Lues par tous|Read by everyone
Échecs enregistrés|Failures recorded
Retour aux notifications|Back to notifications
Suivi par alerte|Tracking by alert
Une alerte est transmise quand l'appareil du compte l'a reçue. Un compte qui n'a pas encore ouvert l'application reste « en attente ».|An alert is delivered when the account's device has received it. An account that has not opened the application yet stays “pending”.
Générée|Generated
Transmise|Delivered
Affichée|Displayed
Lue|Read
Réactivée|Reactivated
Priorité relevée|Priority raised
Complétée|Extended
Échec de transmission|Delivery failure
Échec de génération|Generation failure
Événements|Events
Événement|Event
Type d'événement|Event type
Tous les événements|All events
Alerte|Alert
Appareil|Device
Priorité|Priority
Aucune alerte en cours.|No active alerts.
Aucun événement.|No events.
# autre dans l'export Excel.|# more in the Excel export.
# autres dans l'export Excel.|# more in the Excel export.
Journal inaccessible : {a}|Log unavailable: {a}
# laboratoires|# laboratories
# laboratoire|# laboratory
Exporter en PDF|Export to PDF
Dossier complet en PDF|Full dossier as PDF
Dossiers complets en PDF|Full dossiers as PDF
Liste en PDF|List as PDF
Rapport de synthèse en PDF|Summary report as PDF
Rapport de synthèse|Summary report
Préparation du PDF…|Preparing the PDF…
PDF créé|PDF created
PDF impossible : {a}|PDF could not be created: {a}
Aucun produit à exporter|No product to export
Dossiers des produits|Product dossiers
Liste des produits|Product list
Calendrier des échéances|Calendar of deadlines
Établi le|Issued on
Précision|Details
Part|Share
Expiration|Expiry
Valeurs calculées|Calculated values
Prochaine échéance|Next deadline
Produits et prochaines échéances|Products and next deadlines
AMM obtenues|MAs granted
Numéro d'AMM|MA number
Alertes à traiter : #|Alerts to act on: #
Aucune alerte en rouge ou en orange.|No red or orange alerts.
Documents du dossier : {a} conformes|Dossier documents: {a} compliant
N° du certificat BPF|GMP certificate no.
Expiration du certificat BPF|GMP certificate expiry
Statut du certificat BPF|GMP certificate status
Produit non identifié|Unidentified product
Le signe « ? » remplace un caractère non latin, visible dans l'application.|The “?” sign replaces a non-Latin character, which is visible in the app.
Les # événements les plus récents sont imprimés. L'export Excel les contient tous.|The # most recent events are printed. The Excel export contains them all.
À fournir|To provide
Parcours du dossier|Dossier workflow
Dénomination commune internationale|International non-proprietary name
Synthèse en PDF|Summary as PDF
Synthèses en PDF|Summaries as PDF
Synthèse du produit|Product summary
Synthèses des produits|Product summaries
Aucune échéance|No deadline
Jours de retard|Days overdue
Étapes terminées|Steps completed
Documents conformes|Compliant documents
Situation du dossier|Dossier status
Référence du dossier|Dossier reference
Étape en cours|Current step
Dépôt|Submission
Expiration de l'AMM|MA expiry
Date limite|Due date
Autres questions ouvertes, à lire dans le dossier complet : #|Other open questions, listed in the full dossier: #
Dernier échange avec l'autorité|Latest exchange with the authority
Corbeille|Recycle bin
Gestionnaire|Manager
Gestionnaire de dossiers|Dossier manager
peut modifier les dossiers|can edit dossiers
Réservé à l'administrateur|Administrator only
Accès en consultation : modification impossible|Read-only access: editing is not possible
Restaurer|Restore
Restauration|Restoration
Vider la corbeille|Empty the recycle bin
La corbeille est vide.|The recycle bin is empty.
Supprimée par|Deleted by
Mettre à la corbeille|Move to recycle bin
Placé dans la corbeille|Moved to the recycle bin
La corbeille sera disponible après la mise à jour du script Google.|The recycle bin will be available once the Google script is updated.
La corbeille fonctionne avec le registre partagé. Connectez d'abord cet appareil.|The recycle bin works with the shared register. Connect this device first.
Corbeille inaccessible : {a}|Recycle bin unavailable: {a}
Une fiche supprimée reste ici jusqu'à ce que l'administrateur l'efface. Restaurée, elle reprend sa place et sa référence.|A deleted record stays here until the administrator erases it. Once restored, it returns to its place with its reference.
Fiche restaurée : {a}|Record restored: {a}
Restauration impossible : {a}|Could not restore: {a}
Effacement définitif terminé|Permanently erased
Effacement définitif|Permanent erasure
Effacer définitivement cette fiche ({a}) ? Elle ne pourra plus être restaurée.|Permanently erase this record ({a})? It can no longer be restored.
Effacer définitivement # fiches ? Cette action est irréversible.|Permanently erase # records? This cannot be undone.
Effacer définitivement # fiche ? Cette action est irréversible.|Permanently erase # record? This cannot be undone.
Référence déjà prise sur un autre appareil : {a} devient {b}|Reference already used on another device: {a} becomes {b}
Modification non enregistrée : la fiche {a} a été supprimée entre-temps. Elle se trouve dans la corbeille.|Change not saved: record {a} was deleted in the meantime. It is in the recycle bin.
# modification(s) refusée(s) : votre accès est en consultation|# change(s) refused: your access is read-only
Base partagée injoignable : vérifiez Internet puis recommencez|Shared register unreachable: check your connection and try again
Bienvenue {a} (gestionnaire)|Welcome {a} (manager)
pour chaque utilisateur, selon ce qu'il doit faire.|for each user, according to their role.
: consulte tous les laboratoires.|: views all laboratories.
: voit tous les laboratoires, crée et modifie les fiches, les met à la corbeille et les restaure. Il n'accède ni aux paramètres, ni aux accès, ni aux imports.|: sees all laboratories, creates and edits records, moves them to the recycle bin and restores them. No access to settings, user access or imports.
: consulte uniquement ses propres produits et dossiers. Le filtre est appliqué par le script Google : les données des autres laboratoires ne lui sont jamais envoyées.|: views only its own products and dossiers. The filter is applied by the Google script: data from other laboratories is never sent to it.
Droits de cette personne|Rights of this person
Choisissez les droits de cette personne.|Choose the rights of this person.
Équipe {a} : tous les laboratoires, consultation|{a} team: all laboratories, read-only
Gestionnaire de dossiers : tous les laboratoires, avec modification|Dossier manager: all laboratories, with editing
Rendre gestionnaire|Make manager
Passer en consultation|Switch to read-only
Rôle|Role
Rôle de gestionnaire attribué|Manager role granted
Accès repassé en consultation|Access switched back to read-only
Donner à {a} le droit de créer, modifier et mettre à la corbeille les fiches de tous les laboratoires ?|Give {a} the right to create, edit and move to the recycle bin the records of all laboratories?
Retirer à {a} le droit de modifier ? Son code reste valable en consultation.|Remove the editing right from {a}? The code remains valid for read-only access.
Pour créer un gestionnaire et utiliser la corbeille, installez d'abord la dernière version du script Google.|To create a manager and use the recycle bin, first install the latest version of the Google script.
Code d'accès personnel (gestionnaire de dossiers) :|Personal access code (dossier manager):
La fiche sera placée dans la corbeille : vous pourrez la restaurer. La suppression est notée dans le journal.|The record will be moved to the recycle bin and can be restored. The deletion is recorded in the log.
Fichier joint|File attached
Fichiers joints|Attached files
Joindre un courrier|Attach a letter
Joindre une réponse|Attach a response
Joindre un fichier|Attach a file
Courrier de l’autorité|Letter from the authority
Réponse du demandeur|Applicant's response
Pièce du dossier|Dossier document
Autre document|Other document
# Mo|# MB
# Ko|# KB
Fichiers (PDF, image, Word ou Excel, # Mo au maximum chacun)|Files (PDF, image, Word or Excel, # MB maximum each)
Votre représentant sera averti et vérifiera le document.|Your representative will be notified and will check the document.
Type de document|Document type
Document interne, non montré au laboratoire|Internal document, not shown to the laboratory
Envoyer|Send
Réessayer|Try again
Choisissez au moins un fichier.|Choose at least one file.
Pas de connexion Internet : réessayez plus tard.|No Internet connection: try again later.
Envoi # / #…|Sending # / #…
# fichiers joints|# files attached
Ouverture du fichier…|Opening the file…
Marquer comme vérifié|Mark as checked
Fichier vérifié|File checked
Fichier retiré|File removed
Retirer ce fichier ? Il restera dans la corbeille.|Remove this file? It will stay in the recycle bin.
Retirer ce fichier ?|Remove this file?
Le fichier est prêt.|The file is ready.
Fichiers retirés|Removed files
Retiré par|Removed by
Fichier restauré|File restored
Effacer définitivement ce fichier ? Il part dans la corbeille de Google Drive, où il reste # jours.|Permanently delete this file? It goes to the Google Drive bin, where it stays for # days.
Autoriser les laboratoires à déposer leurs réponses et leurs pièces, pour leurs propres produits|Allow laboratories to submit their responses and documents, for their own products only
Vous recevez une alerte à chaque dépôt et vous vérifiez le document. Le statut de la question ne change pas tout seul.|You receive an alert for each submission and check the document. The status of the question does not change by itself.
Calcul de l’espace utilisé…|Calculating used storage…
Espace utilisé indisponible.|Used storage unavailable.
Les fichiers joints seront disponibles après la mise à jour du script Google.|Attached files will be available once the Google script is updated.
Fichiers de ce registre :|Files in this register:
Espace Google utilisé :|Google storage used:
# Go|# GB
Espace presque plein : à # %, Gmail cesse aussi de recevoir des messages. Libérez de la place ou augmentez l’espace Google.|Storage almost full: at # %, Gmail also stops receiving messages. Free up space or increase your Google storage.
Les copies de nuit gardent la liste des fichiers, pas les fichiers eux-mêmes.|Nightly backups keep the list of files, not the files themselves.
Réponse déposée, à vérifier|Response submitted, to be checked
Courrier de l’autorité joint|Letter from the authority attached
Complétude|Completeness
Complétude des dossiers|Dossier completeness
Complétude du dossier|Dossier completeness
Prêt à déposer|Ready to submit
Dossier complet|Complete dossier
# pièce à fournir ou à corriger|# document to provide or correct
# pièces à fournir ou à corriger|# documents to provide or correct
# pièce à vérifier|# document to check
# pièces à vérifier|# documents to check
# pièce à renseigner|# document to record
# pièces à renseigner|# documents to record
Suivi des pièces non commencé|Document tracking not started
Pièces complètes|Documents complete
Pièces à confirmer|Documents to confirm
# pièces requises conformes|# required documents compliant
Conformes|Compliant
Conformes #|Compliant #
À vérifier|To be checked
À vérifier #|To be checked #
À corriger|To be corrected
À corriger #|To be corrected #
Manquantes|Missing
Manquantes #|Missing #
Non renseignées|Not recorded
Non renseignées #|Not recorded #
Manquante|Missing
Reçue, à vérifier|Received, to be checked
Copier la liste des pièces à fournir|Copy the list of documents to provide
Pièces à fournir|Documents to provide
Créer les lignes manquantes|Create the missing rows
Contrôles automatiques de la fiche : #|Automatic record checks: #
Autres données à compléter|Other data to complete
Compléter|Complete
DCI, dosage et forme pharmaceutique renseignés|INN, strength and dosage form recorded
Code ATC renseigné|ATC code recorded
Composition qualitative et quantitative renseignée|Qualitative and quantitative composition recorded
Durée et conditions de conservation renseignées|Shelf life and storage conditions recorded
Excipients à effet notoire vérifiés|Excipients with known effect checked
Fabricant du produit fini renseigné|Finished product manufacturer recorded
Certificat BPF du fabricant en cours de validité|Manufacturer's GMP certificate currently valid
AMM du pays d’origine enregistrée et en cours de validité|Country-of-origin MA recorded and currently valid
Mandat du représentant local en cours de validité|Local representative's mandate currently valid
Toutes|All
Réclamées|Requested
Réclamée par l’ABREMA|Requested by ABREMA
Aucune pièce dans cette liste.|No documents in this list.
Points à contrôler|Points to check
Source|Source
Source :|Source:
À confirmer selon le produit|To be confirmed for this product
Pièces requises|Required documents
Pièce|Document
Requise|Required
État|Status
Tous|All
Aucun dossier dans cette liste.|No dossiers in this list.
Pièces les plus réclamées par l’ABREMA|Documents most often requested by ABREMA
D’après les questions enregistrées dans ce registre. À vérifier en priorité avant tout nouveau dépôt.|Based on the questions recorded in this register. Check these first before any new submission.
Générer la checklist CTD|Generate the CTD checklist
Pièces adaptées à chaque produit|Documents adapted to each product
Création de # lignes…|Creating # rows…
Déposé le # à #|Submitted on # at #
Ordonnance #|Ordinance #
Règles de dépôt et délais officiels|Submission rules and official deadlines
Ordonnance ministérielle n° # du #.|Ministerial Ordinance No. # of #.
Les exigences viennent de l’ordonnance n° # du #, du guide EAC du Module # et des courriers reçus de l’ABREMA. Vérifiez-les avant le dépôt : une directive de l’autorité peut les compléter.|The requirements come from Ordinance No. # of #, the EAC Module # guideline and the letters received from ABREMA. Check them before submission: a guideline from the authority may add to them.
Article #|Article #
Article # et #|Articles # and #
Une demande complète et distincte par produit, déposée par le fabricant, le propriétaire ou leur représentant local mandaté.|One complete and separate application per product, submitted by the manufacturer, the owner or their authorised local representative.
Dossier en français ou en anglais, avec une partie administrative et une partie technique au format CTD.|Dossier in French or English, with an administrative part and a technical part in CTD format.
Un premier examen vérifie que le dossier est complet. S’il l’est, un accusé de réception est délivré ; sinon, l’autorité demande des compléments ou rejette le dossier.|A first screening checks that the dossier is complete. If it is, an acknowledgement of receipt is issued; otherwise the authority requests additional information or rejects the dossier.
L’évaluation dure # mois au plus.|The assessment takes no more than # months.
Les compléments demandés sont à fournir dans les # mois. Passé ce délai, la demande est caduque.|Requested additional information must be provided within # months. After that, the application lapses.
Une prolongation se demande par écrit. Si le nouveau délai est dépassé, la demande est rejetée et il faut en déposer une autre.|An extension is requested in writing. If the new deadline is missed, the application is rejected and a new one must be submitted.
L’AMM est valable # ans. Elle devient caduque si le produit n’est pas exploité pendant # ans.|The MA is valid for # years. It lapses if the product is not marketed for # years.
Le renouvellement se demande au moins # jours avant l’expiration. À défaut, l’AMM est suspendue.|Renewal must be requested at least # days before expiry. Otherwise the MA is suspended.
Le maintien au registre national se demande au moins # mois avant l’échéance, avec le paiement des frais annuels.|Retention in the national register must be requested at least # month before the due date, with payment of the annual fee.
Un formulaire par produit|One form per product
Code ATC exact|Correct ATC code
Nom et adresse complète de tous les fabricants, substance active comprise|Name and full address of all manufacturers, including the active substance
Représentant technique local au Burundi|Local technical representative in Burundi
Même nom commercial que dans le reste du dossier|Same trade name as in the rest of the dossier
Signée par le titulaire ou le fabricant|Signed by the MA holder or the manufacturer
Papier et version électronique, en français ou en anglais|Paper and electronic version, in French or English
Mandat en cours de validité|Mandate currently valid
Au nom du représentant local qui dépose|In the name of the local representative submitting the application
Certificat de produit pharmaceutique au modèle OMS|Certificate of pharmaceutical product in the WHO format
Copie notariée|Notarised copy
En cours de validité au jour du dépôt|Valid on the day of submission
Site du fabricant du produit fini|Site of the finished product manufacturer
Copie notariée et en cours de validité|Notarised and currently valid copy
Même adresse que sur le formulaire|Same address as on the form
Montant conforme au tarif en vigueur|Amount in line with the current fee schedule
Versement crédité sur le compte de l’autorité|Payment credited to the authority's account
Dans au moins une langue officielle du Burundi|In at least one official language of Burundi
DCI, forme, teneur en principes actifs, quantité contenue|INN, dosage form, active substance content, quantity contained
Numéro de lot, date de péremption, conditions de conservation|Batch number, expiry date, storage conditions
Nom du fabricant réel|Name of the actual manufacturer
Excipients à effet notoire (lactose, par exemple)|Excipients with known effect (lactose, for example)
Conditionnements primaire et secondaire de ce produit|Primary and secondary packaging of this product
Conforme au RCP|Consistent with the SmPC
Durée de conservation indiquée|Shelf life stated
Notice de ce produit, et non d’un autre|Leaflet for this product, not another one
Rubrique 6.1 : excipients identiques à la composition|Section 6.1: excipients identical to the composition
Rubrique 6.5 : tout le conditionnement décrit|Section 6.5: all packaging described
Code ATC et nom commercial identiques au formulaire|ATC code and trade name identical to the form
Attestation du prix grossiste hors taxe (PGHT)|Wholesale price excluding tax statement (PGHT)
Prix du produit fini, par présentation|Price of the finished product, per presentation
Devise et présentation précisées|Currency and presentation stated
Liste des pays où le produit est autorisé|List of countries where the product is authorised
Pays, statut, dates, avec les AMM notariées|Countries, status and dates, with notarised MAs
Demandes en cours, refus et retraits déclarés|Pending applications, refusals and withdrawals declared
Copies notariées des AMM|Notarised copies of the MAs
Preuve d’approbation par une autorité de référence ou l’OMS|Evidence of approval by a reference authority or WHO
Préqualification OMS, autorité reconnue, rapport d’évaluation|WHO prequalification, recognised authority, assessment report
Rapport d’évaluation partagé, pour une procédure abrégée|Shared assessment report, for an abridged procedure
Déclaration de conformité aux dossiers autorisés dans la région|Declaration of sameness with dossiers authorised in the region
Même dossier et même nom commercial que dans les autres pays de l’EAC|Same dossier and same trade name as in the other EAC countries
Utile si le produit est autorisé au Kenya, en Ouganda ou en Tanzanie|Useful if the product is authorised in Kenya, Uganda or Tanzania
Échantillons commerciaux du produit|Commercial samples of the product
Modèle vente, avec certificat d’analyse|Sale pack, with certificate of analysis
Nombre suffisant pour une analyse complète et une répétition|Sufficient number for one full analysis and one repeat
Péremption suffisante au jour du dépôt|Sufficient remaining shelf life on the day of submission
Table des matières des modules 1 à 5|Table of contents of Modules 1 to 5
Pièces, volumes et onglets|Documents, volumes and tabs
CTD présenté en 5 modules séparés|CTD presented in 5 separate modules
Déclaration et informations sur les experts|Expert declaration and information
Experts des résumés du Module 2|Experts for the Module 2 summaries
Déclaration signée, formation et expérience|Signed declaration, training and experience
CEP et lettre d’accès|CEP and letter of access
Certificat de conformité à la Pharmacopée européenne, si disponible|Certificate of suitability to the European Pharmacopoeia, if available
Période de recontrôle indiquée, sinon études de stabilité|Re-test period stated, otherwise stability studies
Quantité et pourcentage de chaque composant|Quantity and percentage of each component
Excipients conformes à une pharmacopée reconnue (BP, USP, Ph. Eur., Ph. Int.)|Excipients compliant with a recognised pharmacopoeia (BP, USP, Ph. Eur., Ph. Int.)
Formule du lot, contrôles en cours, étapes critiques et produits intermédiaires|Batch formula, in-process controls, critical steps and intermediates
Datées, signées, avec numéro et version en vigueur|Dated, signed, with current number and version
Une par fabricant de substance active|One per active substance manufacturer
Substances apparentées selon la monographie citée|Related substances according to the cited monograph
Substance active et produit fini|Active substance and finished product
Au moins 2 lots pilotes ou industriels, et les lots mis en stabilité|At least 2 pilot or production batches, plus the stability batches
Produit fini : au moins 3 lots consécutifs, commerciaux ou pilotes|Finished product: at least 3 consecutive commercial or pilot batches
Accélérée (40 °C / 75 % HR) et long terme (30 °C / 75 % HR)|Accelerated (40 °C / 75 % RH) and long term (30 °C / 75 % RH)
Impuretés et substances apparentées comprises|Impurities and related substances included
Couvre la durée de conservation demandée|Covers the requested shelf life
Résultats datés et signés|Results dated and signed
Libération et péremption|Release and shelf life
Datées, signées, avec numéro et version|Dated, signed, with number and version
Impuretés spécifiées, non spécifiées et totales|Specified, unspecified and total impurities
Spécifications du produit fini, et non de la substance active|Specifications of the finished product, not of the active substance
Protocole ou rapport de validation (3.2.P.3.5)|Validation protocol or report (3.2.P.3.5)
Matériau du conditionnement secondaire et taille du conditionnement (3.2.P.7)|Secondary packaging material and pack size (3.2.P.7)
Études de stabilité de la substance active|Active substance stability studies
Accélérée et long terme (3.2.S.7)|Accelerated and long term (3.2.S.7)
Au moins 3 lots consécutifs|At least 3 consecutive batches
Couvre toute la période de recontrôle|Covers the full re-test period
Rapport de développement pharmaceutique|Pharmaceutical development report
Section 3.2.P.2, complet et signé|Section 3.2.P.2, complete and signed
Études comparatives avec le produit de référence|Comparative studies with the reference product
Choix des excipients et des conservateurs justifié|Choice of excipients and preservatives justified
Informations sur le produit de référence|Reference product information
Innovateur ou comparateur, selon OMS TRS 992, annexe 8|Innovator or comparator, according to WHO TRS 992, Annex 8
Nom de marque, fabricant et son adresse|Brand name, manufacturer and address
Numéro de lot et date de péremption|Batch number and expiry date
Dossiers de lot maître et exécuté|Master and executed batch records
Lot exécuté rempli, daté et signé|Executed batch record completed, dated and signed
Protocole et engagement de stabilité|Stability protocol and commitment
Suivi après autorisation (3.2.P.8.2)|Post-approval follow-up (3.2.P.8.2)
Premier lot industriel placé en stabilité à long terme|First production batch placed on long-term stability
Engagement à transmettre les résultats restants|Commitment to submit the remaining results
Plan annuel de gestion des risques|Annual risk management plan
Bioéquivalence ou justification de dispense|Bioequivalence or biowaiver justification
Rapport d’étude contre le produit de référence, ou biowaiver|Study report against the reference product, or biowaiver
Rapport complet au Module 5|Full report in Module 5
Plan de surveillance après commercialisation|Post-marketing surveillance plan
Pharmacovigilance passive|Passive pharmacovigilance
Justification de l’association à dose fixe|Fixed-dose combination justification
Intérêt de l’association, bénéfices et risques|Rationale for the combination, benefits and risks
À fournir si aucun produit de référence ne contient l’association|To be provided if no reference product contains the combination
Dossier technique au format STED|Technical dossier in STED format
Guide EAC des dispositifs médicaux, annexe III|EAC medical device guideline, Annex III
Version électronique|Electronic version
Conformité aux principes essentiels de sécurité et de performance|Compliance with the essential principles of safety and performance
Caractéristiques et performances|Characteristics and performance
Évaluation biologique|Biological evaluation
Données de biocompatibilité complètes|Complete biocompatibility data
Système de management de la qualité et gestion des risques|Quality management system and risk management
Sévérité, probabilité, détectabilité|Severity, probability, detectability
Stabilité du dispositif|Device stability
Durée de conservation, en cours d’utilisation, au transport|Shelf life, in-use and transport stability
Déclaration de conformité ou certificat CE|Declaration of conformity or CE certificate
En cours de validité|Currently valid
Attestations des intervenants de la fabrication|Statements from the parties involved in manufacturing
Fabrication, matières premières, articles de conditionnement|Manufacturing, raw materials, packaging components
Désignation du responsable de matériovigilance|Appointment of the medical device vigilance officer
Au Burundi|In Burundi
Ordonnance #, Courriers de l’ABREMA|Ordinance #, ABREMA letters
Guide EAC|EAC guideline
Guide EAC, Courriers de l’ABREMA|EAC guideline, ABREMA letters
Courriers de l’ABREMA|ABREMA letters
Ordonnance #, Guide EAC, Courriers de l’ABREMA|Ordinance #, EAC guideline, ABREMA letters
Ordonnance #, Guide EAC|Ordinance #, EAC guideline`;
let L='fr';try{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='fr')localStorage.setItem(KEY,q);L=localStorage.getItem(KEY)==='en'?'en':'fr'}catch(e){}
const N='(\\d[\\d/.,: \\u00a0\\u202f]*\\d|\\d)',DD=new Map(),norm=s=>s.replace(/[\s\u00a0\u202f]+/g,' ').replace(/’/g,"'").trim(),D=new Map(),P=[];
for(const l of RAW.split('\n')){const i=l.indexOf('|');if(i<0)continue;const f=norm(l.slice(0,i)),e=l.slice(i+1).replace(/'/g,'’');
 if(/\{[abi]\}/.test(f)){const v=[];P.push([new RegExp('^'+f.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{([abi])\}|#/g,(m,x)=>{v.push(x||'#');return x==='i'?'([A-Z]{2,3}-[\\w-]+)':x?'(.+?)':N})+'$'),v,e,f.length])}else D.set(f,e)}
P.sort((a,b)=>b[3]-a[3]);
const cache=new Map(),RN=new RegExp(N,'g');
/* renvoie la traduction, ou null si le texte n'est pas connu */
function known(s,d){if(DD.has(s))return DD.get(s);if(D.has(s))return D.get(s);
 if(DD.size){const m=/^(.{2,60}? [–·] )(.+)$/.exec(s);if(m&&DD.has(m[2]))return m[1]+DD.get(m[2])}
 const nums=[],k=s.replace(RN,m=>{nums.push(m);return '#'});if(nums.length&&D.has(k)){let i=0;return D.get(k).replace(/#/g,()=>nums[i++]??'')}
 let m;
 if(m=/^([⚠◀▸+·:,–-]\s*)(.+)$/.exec(s)){const t=known(m[2],d+1);if(t!=null)return m[1]+t}
 if(m=/^(M?\d+(?:[-.]\d+)*\s*[–.] )(.+)$/.exec(s)){const t=known(m[2],d+1);if(t!=null)return m[1]+t}
 if(m=/^(.+?)( ▸|:|…|;)$/.exec(s)){const t=known(m[1].trim(),d+1);if(t!=null)return t+m[2]}
 if(m=/^(.+) (\(\d+(?: ?\/ ?\d+)?\)|\d+)$/.exec(s)){const t=known(m[1],d+1);if(t!=null)return t+' '+m[2]}
 if(d<4)for(const [r,v,e] of P){m=r.exec(s);if(!m)continue;const n=[],o={};v.forEach((x,i)=>{if(x==='#')n.push(m[i+1]);else o[x]=any(m[i+1],d+1)});let i=0;return e.replace(/\{([abi])\}|#/g,(q,x)=>x?o[x]:n[i++]??'')}
 if(d<4&&s.length<1200){for(const[sep,out]of[[' · ',' · '],['; ','; '],[' – ',' – '],[' → ',' → '],[' : ',': '],[', ',', ']]){if(!s.includes(sep))continue;const p=s.split(sep);if(sep===', '&&p.some(x=>x.length>70))continue;
   const t=p.map(x=>known(x.trim(),d+1));const hit=t.filter(x=>x!=null).length;if(hit&&(sep!==', '||s.length<200||hit===p.length)&&(sep!==' : '||t[0]!=null||p[0].length<40))return p.map((x,i)=>t[i]??x).join(out)}
  if(m=/^(.+) \((.+)\)$/.exec(s)){const a=known(m[1],d+1),b=known(m[2],d+1);if(a!=null||b!=null)return(a??m[1])+' ('+(b??m[2])+')'}}
 return null}
const any=(s,d)=>known(s,d)??s;
function tr(s){if(L!=='en'||typeof s!=='string'||!/[A-Za-zÀ-ÿ]/.test(s))return s;let r=cache.get(s);if(r===undefined){const t=known(norm(s),0);r=t==null?s:/^\s*/.exec(s)[0]+t+/\s*$/.exec(s)[0];if(cache.size>8000)cache.clear();cache.set(s,r)}return r}
const AT=['placeholder','aria-label','title','alt','data-l'],TX=new WeakMap(),AX=new WeakMap(),SKIP=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
function text(n){const p=n.parentElement;if(!p||SKIP.test(p.tagName)||p.closest('[data-notr]'))return;const o=TX.get(n);if(o&&o[1]===n.nodeValue)return;const s=n.nodeValue,t=tr(s);if(t===s)return;
 if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',s.trim());TX.set(n,[s,t]);n.nodeValue=t}
function attrs(el){for(const a of AT){if(!el.hasAttribute(a))continue;const s=el.getAttribute(a),m=AX.get(el)||{};if(m[a]&&m[a][1]===s)continue;const t=tr(s);if(t===s)continue;m[a]=[s,t];AX.set(el,m);el.setAttribute(a,t)}}
function walk(root){if(root.nodeType===3)return text(root);if(root.nodeType!==1)return;attrs(root);const w=document.createTreeWalker(root,5);let n;while(n=w.nextNode())n.nodeType===3?text(n):attrs(n)}
function back(){const w=document.createTreeWalker(document.documentElement,5);let n;while(n=w.nextNode()){if(n.nodeType===3){const o=TX.get(n);if(o&&o[1]===n.nodeValue)n.nodeValue=o[0];TX.delete(n)}else{const m=AX.get(n);if(m){for(const a in m)if(n.getAttribute(a)===m[a][1])n.setAttribute(a,m[a][0]);AX.delete(n)}}}}
new MutationObserver(R=>{if(L==='en')for(const r of R){if(r.type==='childList')r.addedNodes.forEach(walk);else if(r.type==='characterData')text(r.target);else attrs(r.target)}deco()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
function apply(){document.documentElement.lang=L;cache.clear();back();if(L==='en')walk(document.documentElement);document.querySelectorAll('.lgb').forEach(face);try{dispatchEvent(new Event('langue'))}catch(e){}}
function set(l){if(l===L)return;L=l;try{localStorage.setItem(KEY,l)}catch(e){}apply()}
addEventListener('storage',e=>{if(e.key===KEY){const l=e.newValue==='en'?'en':'fr';if(l!==L){L=l;apply()}}});
/* bouton : absent des applications affichées dans l'enveloppe, qui a déjà le sien */
const nested=(()=>{try{return self!==top}catch(e){return true}})();
function face(b){const f=L==='fr';const t=f?'EN':'FR',a=f?'Switch to English':'Passer en français';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-label',a);b.title=a;b.lang=f?'en':'fr'}
function mk(css){const b=document.createElement('button');b.type='button';b.className='lgb';b.setAttribute('data-notr','');b.style.cssText='min-width:44px;min-height:40px;border:1px solid #ffffff73;border-radius:9px;background:transparent;color:#fff;font:700 15px TNW,"Times New Roman",Tinos,serif;cursor:pointer;flex:none;padding:0 8px;'+css;b.onclick=()=>set(L==='fr'?'en':'fr');face(b);return b}
function deco(){if(nested||!document.body)return;const q=s=>document.querySelector(s);
 const h=q('header.hd');if(h&&!h.querySelector('.lgb'))h.insertBefore(mk(''),q('#instBtn'));
 const o=q('#pinOv');if(o&&!o.querySelector('.lgb'))o.append(mk('position:absolute;top:14px;right:14px;min-height:44px;'));
 const b=q('#bar');if(b&&!b.querySelector('.lgb'))b.insertBefore(mk('min-height:36px;margin:0 2px;'),q('#ib'));
 const c=q('#scr');if(c&&!q('#lgs')){const x=mk('position:fixed;top:14px;right:14px;z-index:6;min-height:44px;background:#1d2433;');x.id='lgs';document.body.append(x)}
 const x=q('#lgs');if(x&&c&&x.hidden!==c.hidden)x.hidden=c.hidden}
/* couples [français, anglais] venant du registre ; les listes abrègent certains textes, d'où les versions coupées */
function data(R){DD.clear();for(let [f,t] of R||[]){if(!f||!t)continue;const e=String(t).replace(/'/g,'’');f=String(f);DD.set(norm(f),e);for(const n of [70,100,110,120])if(f.length>n)DD.set(norm(f.slice(0,n)),e.slice(0,n))}cache.clear()}
window.LANGUE={tr,data,get l(){return L},set,rows:r=>L!=='en'?r:r.map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[tr(k),typeof v==='string'&&(v.length<120||DD.has(norm(v)))?tr(v):v])))};
const go=()=>{deco();if(L==='en')walk(document.documentElement);document.documentElement.lang=L;const c=document.getElementById('scr');if(c)new MutationObserver(deco).observe(c,{attributes:true,attributeFilter:['hidden']})};
document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go();
})();
