## API Rest & Json Web Token

Créer un système utilisateur sécurisé avec NodeJS et les Json Web Token


## Comprendre JSON Web Tokens (JWT)

Introduction:

Les JSON Web Tokens (JWT) sont un standard de sécurité qui permet le transfert sécurisé d'informations entre

parties. Ils sont largement utilisés pour l'authentification, la transmission d'informations, le contrôle d'accès

et le renforcement des applications web. Dans ce tutoriel, nous allons explorer ce qu'est un JWT, comment il

fonctionne et comment l'utiliser dans vos projets.

## 1. Qu'est-ce qu'un JWT?

Un JWT est un type de jeton numérique qui agit comme un moyen de transmettre des informations entre le client et

le serveur de manière sécurisée. Il est composé de trois parties : la déclaration, le signature et le encodage.

Chacune de ces parties est séparée par des points décimaux.


## Structure et fonctionnement

- 2. Structure des JWT:

Un JWT est formé de trois parties distinctes :

- \- Header : Contient des informations sur le type de jeton (JWT) et le algorithme de codage.

- \- Payload : Contient des informations ou des assertions qui sont échangées. (le corps => body de la requête)

- \- Signature : Une signature numérique qui vérifie l'intégrité des jetons. Elle est générée en utilisant le secret du serveur et le contenu du jeton.

- 3. Fonctionnement des JWT:

- 1. L'application demande des informations de l'utilisateur au serveur.

- 2. Le serveur authentifie l'utilisateur et génère un jeton JWT.

- 3. Le serveur envoie le jeton JWT au client.

- 4. Le client l'utilise pour authentifier des demandes ultérieures au serveur en le envoyant dans le jeton JWT dans

le champ `Authorization` de la requête HTTP.


## Format et utilisation

4. Format du JWT:

Un JWT est une chaîne de caractères codée de la manière suivante: `xxxxx.yyyyy.zzzzz.wwwvvv`, où `xxxxx` est le

type de jeton, `yyyyyy` est le token de déclaration, `zzzzz` est le token de signature, et `wwwvvv` est la

signature numérique.

- 5. Comment utiliser JWT:

- \- Génération : Utilisez un client JWT pour générer un jeton JWT après l'authentification de l'utilisateur.

- \- Validation : Le serveur doit valider le jeton JWT à chaque requête pour s'assurer qu'il est valide et n'a pas été modifié.

- \- Exemples de bibliothèques : Il existe de nombreuses bibliothèques JWT pour différentes langages de programmation, comme `jsonwebtoken` pour Node.js, `pyjwt` pour Python, `jsonwebtoken` pour JavaScript, etc.


## Mise en place du projet :

Création du dossier du projet JWT_Fullstack

Initialisé votre dépôt git : git init

```
"name": "jwt_fullstack", » © JWT_Fullstack
"version": "1.6.6", > Diidea
Dbackend A
“main”: "index.js", » Dsre
"scripts": { v
“node --test backend/test/auth.test.js", D app_data.json
"nodemon ./backend/src/app.js" - D middleware
```

Initialisé Node Package Manager : npm init –y

Installé les dépendances :

```
"keywords": [],
& routerjs
*dependencies”: {
"“beryptjs*:
"dotenv*:
» Otest
```

npm i bcryptjs dotenv express jsonwebtoken nodemon

```
“express”:
auth.testjs "*9.6.3",
Dfrontend “nodemon*:
+ v Dess
```

bcryptjs: implémente l'algorithme de hachage de mots de passe

```
bootstrap.css
E styles.css
```

dotenv : Chargement des variables d'environnement depuis le fichier .env

```
Dis
88
<> index.html
```

express : Micro Framework pour créer des serveurs et routes

```
<>login.html
<> register.html
> (node_modules library root
```

jsonwebtoken : Échange des informations JSON vérifiées par signature numérique

```
env
© package-lock.json
```

nodemon: Inspection de changement et redémarrage de l’application node

```
\> Libraries
> = Scratches and Consoles
```


## Les variables d’ environnement :

```
PORT=3000
```

A la racine de votre projet, créer un fichier .env :

```
JWT_EXPIRE_IN=1h
DATA_FILE_PATH=./backend/src/datas/app_data.json
```

Ensuite dans vos dossiers : backend/src/datas/app_data.json

On ajoute un objet globale ‘users’ qui est un tableau vide :

```
"users":
```

On commence par le fichier backend/src/store.js

Il est une Couche d'accès / gestion des données (lecture, écriture, recherche

d'utilisateurs ou d'entités), faisant l'interface entre la logique métier et la persistance.

Il est constitué de 6 fonctions (asynchrone)

Chacune de ces fonctions sont destinées a interagir avec API => l’objet Users[]


## Store.js

```
import crypto from "node:crypto"; //Module permettant de manipuler les données cryptographiques
import fs from //Module Les imports EcmaScript : permettant de manipuler les fichiers
import path from 'node:path'; //Module permettant de manipuler les chemins de fichiers
On créer ensuite une fonction : //1. Appel du fichier de données json
const file_path :string = path.resolve((process.env.DATA_FILE_PATH || "./datas/app_data.json"));
//2. Recuperation sécurisée des données et ecriture
const ensure_data_file = async () :Promise<void> => { Show usages
await fs.mkdir(path.dirname(file_path), options: { recursive: true }); //Acces au dossier et fichier
await fs.access(file_path); //Acces au fichier
(error) {
const initial_data :{users:…} = {users: []}; //Creation du fichier si il n'existe pas
await fs.writeFile(file_path, JSON.stringify(initial_data, replacer: null, space: 2)); //Ecriture du fichier + options
```

La fonction ensure_data_file() sera utilisée dans les fonctions suivante:

Lecture, Ecriture, Normalisation, Trouver l’utilisateur par Email, Créer un utilisateur


## Store.js (Suite)

Lecture, écriture et normalisation pour le fichier app_data.json

```
//3. Recuperation des données et lecture
export const read_app_data = async () :Promise<(.)> => { Show usages
await ensure_data_file();
//Lecture des données
const raw :sting = await fs.readFile(file_path, options: "utf-8");
//Parser les données = données brutes a données structurées
const parsed = JSON.parse(raw);
return{
users: Array.isArray(parsed.users) ? parsed.users : [] //Les données ? sinon tableau vide
H
}+
//4. Recuperé et ecrire des données
export const write_app_data = async (data) :Promise<void> => { Show usages
await ensure_data_file();
const temp_path :sting = //Chemin temporaire
await fs.writeFile(temp_path, JSON.stringify(data, replacer null, space: 2), options: //Ecrire les données
await fs.rename(temp_path, file_path); //Renommer le fichier = evite la coruption si le processus est interompu
//5. Normalisé L'email
const normalize_email = (email) => { Show usages
return String( value: email || "").trim() .toLocaleLowerCase();
+
```


## Store.js (Suite)

```
//6. Recheche d'utilisateur par email, retourne un objet complet avec password Hashé
On créer ensuite : export const find_user_by_email = async (email) => { Show usages
const normalized = normalize_email(email);
if(Inormalized) return null;
Une fonction de recherche : const data = await read_app_data();
return data.users.find((user :T ) :boolean => normalize_email(user.email) normalized) || null;
Et une fonction de création :
//7. Creer un objet utilisateur dans app_data.json, il attend un password hashe retourne L'objet user
export const create_user Show usages
const nornatized
AFCinormalized || !password_nash){
Pour la création d’un objet User : throw new Error(*Email et password hash sont requis pour
+
const data = amait read_app_data(); //Lecture des utilisateurs
const atready_exist:T = data.users.find((user :T ) :boolean (usen.enail) normatized); //si l'utilisateur existe déjà
On normalise l’email, on lit les donnés … AfCatready_exist{ const enr :Evor = new ErrorC'Un cet email existe déjà 1");
On vérifié que l’utilisateur n’existe pas déjà
On créer un nouvel objet User
//Code d'erreur pour 1e client 409 sur La route POST
createdat: neu
//Ajouter l'objet au tableau json
On l’ajoute au tableau json[Users] data.users.push(new_user)
On hash le mot de passe sans l’afficher en claire return safeUser;
avait /Ecrire les données dans le fichier (enregistrer)
//Mettre le hash en cache = evite les mot de passe en clair et Le renvoie du mot de passe dans la reponse HTTP
const {password_hash: _removed, safeUser } = neu_user;
```


## Le middleware d'authentification: auth.js

On créer ensuite : backend/src/middleware/auth.js

```
import jwt from “jsonwebtoken*; // Middleware pour vérifier les tokens JWT
//1. Recupere la clé secrète depuis le fichier .env
const get_jwt_secret = () processenv.JWT SECRET => {Show usages
const secret =
ifCisecret) {
```

C’est un middleware d'authentification chargé d'intercepter les requêtes entrantes, d'extraire le token JWT (souvent depuis l'en-tête Authorization: Bearer <token>)?

```
throw new ErrorC"JWT_SECRET est manquant dans Le fichier
+
return secret;
//2. express verifie L'entete de La requête => Bearer <token>"
//M\ attache Le paytaod decodé de reg.user si le jeton (token) est valide
export const authenticate_token = (reg, res, next) => {Show usages
```

Il est chargé de vérifier sa signature et son expiration, puis d'attacher les informations utilisateur à la requête (ou de renvoyer 401/403).

RAPPEL : Un JWT est formé de trois parties distinctes :

```
tryt
const auth_header :sting = reg.neaders.authorization; // Recupere l'entete de a requete
AfCtauth_neader [| typeof auth_n {
return res.status(401) “Jeton (token) est manquant*});
const parts = auth_header.trin() -split( spliter /\s+/); // SpLit L'entete de la requete en deux parties
!== 2 || “bearer* ||
return res.status(401).json({message: “Format du jeton (token) d'authentification est invalide : attendu Bearer
+
/Ne jeton (token) est 1a partie[1]
```

- \- Header : Contient des informations sur le type de jeton (JWT) et le algorithme de codage.

```
const token = parts[1];
te token
const decoded :any jvt.verify(token, get_jwt_secretO);
//Requète de recherche de l'utilisateur
=
: decoded.sub
```

- \- Payload : Contient des informations ou des assertions qui sont échangées. (le corps => body de la requête)

```
email: decodedena
decoded.rote ||
dat:
exp: decoded.exp,
H
return «Oo;
(errord{
```

- \- Signature : Une signature numérique qui vérifie l'intégrité des jetons. Elle est générée en utilisant le secret du serveur et le contenu du jeton.

```
=== *JsonilebToken£rror") {
return res.status(401).json({message: "Le jeton (token) est invalid
+
AfCercor.
return res.status(401).json({message: “Le jeton (token) à expiré, merci de vous reconnecté !"});
ir middleware authenticateToken : * + error);
return “Enneur interne du serveur Lors de La vérification du jeton (token)
```


## Le routing de l’API

On passe ensuite au router :

backend/src/routes/router.js : Définition des routes HTTP (ex. : inscription, connexion, route protégée vérifiant le JWT)

et association avec leur logique de traitement.

Les imports et constantes globales :

```
import express from "express"; //Microframework pour créer des serveurs et des routes
import bcrypt from "beryptjs"; //Librairie pour hasher les mots de passe
import jwt from "jsonwebtoken"; //Librairie pour créer des tokens JWT
import {find_user_by_email, create_user} from *../store.js"; //Fonction pour trouver un utilisateur par email et créer un nouvel utilisateur
iffport {authenticate_token} from “../middleware/auth.js"; //Fonction pour authentifier un token JWT
import {read_app_data} from "../store.js"; //Fonction pour lire les données de l'application
//1. Le router pour les routes de l'authentification
const router :Router = express.Router();
const BCRYPT_ROUNDS :number = 10; //Nombre de tours de hachage pour bcrypt
```


## backend/src/routes/router.js

On récupère ensuite le Json Web Token et sa clé secrète et on vérifie la structure de l’email avec des expressions

régulière (REGEX)

```
//2. Recuperer le JWT
const get_jwt_secret = () : string | process.env.JWT_SECRET => { Show usages
const secret = process.env.JWT_SECRET;
if(!secret){
throw new Error("JWT_SECRET est requis, il est manquant dans Le variables d'environnement (.env) !");
+
@ return secret;
+
//3. Verifier l'email avec des Regex
const is_valid_email = (email) => { Show usages
return typeof email === "string" &&
+
```

On créer ensuite une 1er route HTTP POST /’register’ pour enregistrer un utilisateur, haché le mot de passe et lui ajouté

un rôle (‘user’ par default)


## backend/src/routes/router.js -> Inscription

Méthode HTTP POST

Récupère les

données du

formulaire

```
//4. Inscription utilisateur = POST /auth/register
=> { router.post( path: "/register", handlers: async (reg : Request<P, ResBody, RegBody, ReqQuery, LocalsObj> , res :Response<ResBody, LocalsObj> ) :Promise<…
try {
const {email, password} = reg.body; //Récupérer les données de l'utilisateur depuis la requête ou objet vide
//Verifié email avec REGEX
ifClis_valid_email(email)){
return res.status( code: 400).json( body: {ferror: "L'email n'est pas valide"});
+
//Mot de passe = string + Longuer
if(typeof password !== "string" || password.length <
return res.status( code: 400).json( body: "Le mot de passe doit être une chaîne de caractères de Longueur minimum de 8
+
```

Vérifie email et mot

de passe

```
//Hashé le mot de passe avec bcrypt
const password_hash :sting = await bcrypt.hash(password, BCRYPT_ROUNDS) ;
//Creer objet user
const created_user = await create_user( {email, password_hash, role = {
email, password_hash, role: "user"
```

Hash du mot de

passe

```
console.log("Utilisateur créé avec succès", created_user);
//Status si ca marche
return res.status( code: 201).json( body: {
message: "Utilisateur créé avec succès”,
user: created_user
```

Créer l’objet User

```
bi
(error){
if(error.code “EMAIL_ALREADY_EXISTS"){
```

Valider ou afficher

une erreur

```
return res.status( code: 409).json( body: {error: "L'email existe
+
console.error("Erreur POST /register" + error);
return res.status( code: 500).json( body: {ferror: “Une erreur est survenue Lors de la création de l'utilisateur coté serveur ! + error});
```


## backend/src/routes/router.js -> Connexion

```
//S. Connexion utilisateur = POST
router.post( pat “/Login*, async (peg :Request<P, ResBody, RegBody, pes : Response<ResBody,
```

Récupérer les données des champs du formulaire

Validation de l’email

```
try
{
const {email, = reg.body ?? {H;
AfClis_valid_email(email) [| typeof password !== “string” === 04
return res.status( code: 400).json( body. {error: et mot de passe sont obligatoires
+
objet user
const user =
const generic_auth_error :sting = “Vos identifiants sont
D)
```

Validation du mot de passe en comparant le mot

```
return pes.status( code: 401).json( body: {error: generic_auth_error});
//Verification du mot de passe hashé
const is_valid_passmord :bodesn = berypt.compare(pessnord,
```

passe en claire avec sa clé de hachage

```
return pes.status( code 401).json( body: ferror: generic_auth_error});
```

(bcrypt,compare(password, user.password_hash))

```
+
//Création du token paytoad jut
const payload = 4
sub: user.id,
email: user.email,
```

Création du Payload (corps de la requête)

```
role: user.role Il “user,
H
/Ne jeton temporaire
const token =
expiresIn: || "1h"
```

Créer un jeton temporaire (1 heure)

```
return res.status( code 200).json( body. {
token,
tokenType: “Bearer”,
```

Retourner l’objet user avec ses options

Valider ou afficher une erreur

```
expiresIn: || “1h*,
user:{
dd: user.id,
user email,
role: user.role I “user*,
+
Cerrord{
console.error(“Erreur POST /auth/login® + error);
return res.status( code: 588).json( body: {error: "Une erreur est survenue Lors de La connexion de L'utilisateur coté serveur
```


## backend/src/routes/router.js -> Profile

Si la connexion matche ?

```
//6.
Acces au profile une fois l'utilisateur connecté
router.get( path: "/profile”, authenticate_token, async (reg : Request<P, ResBody, RegBody, RegQuery, LocalsObj> , res :Response<any, Record<.>> ) :Promises>
tryf
const data = await read_app_data();
const user :T = data.users.find(u :T => u.id === reg.user.id);
ifCluserd{
```

On récupère l’utilisateur a l’aide de son ID

```
return res.status( code: 404).json( body: {message: “Utilisateur non trouvé"});
+
return res.status( code: 200).json( body: {
user: {
id: user.id,
email: user.email,
role: user.role || “user”,
```

Si ca matche ?

```
createdAt: user.createdAt,
+
tokenMeta:{
issueAt: reg.user.iat,
```

On récupère l’objet user et ses méta données JWT

```
expireAt: reg.user.exp,
+
Fcatch (error){
console.error("Erreur GET /profile” + error);
return res.status( code: 500).json( body: {message: “Erreur interne du serveur Lors de la récupération du profile de
```

Sinon on affiche une erreur

```
hp
default router; Show usages export
```


## Point d'entrée principal de l'application serveur

backend/src/app.js :

```
import "dotenv/config"; // Chargement des variables d'environnement depuis le fichier .env
import express from "express";// Microframework pour creer des serveurs et routes
import router from "./routes/router.js"; //Fichier contenant les routes de l'application
import path from "path"; // Module pour travailler avec les chemins de fichiers
```

Point d'entrée principal

```
import {fileURLToPath} from "node:url"; // Module pour convertir une URL en chemin de fichier
```

de l'application serveur

```
//Gestion de conversion URL en chemin de fichier
```

(initialisation du

```
const __filename :sting =
const __dirname :sting = path.dirname(__filename);
```

Framework type

```
const frontend_path :sting = path.resolve(__dirname, "../../frontend");
```

Express, middlewares

```
const app :Express = express(); //Instance d'express
```

globaux, branchement

```
const port :number = Number(process.env.PORT) || 3000; // Port d'écoute du serveur backend
```

du routeur, démarrage

```
app.use(express.static(frontend_path));// Chemin vers le dossier frontend (les fichier statique accessible)
```

de l'écoute HTTP).

```
app.use(express.json());// Middleware pour parser les requêtes JSON
app.use(router); // Middleware pour utiliser les routes définies dans le fichier router.js prefixé par auth
```

## Dans package.json

```
//Ecoute
"scripts": { app.listen(port, hostname: () :void => {
"test jode --test backend/test/auth.test.js", console.Log(‘Serveur backend démarré sur le port
"start*: “nodemon ./backend/src/app.js"
DA
```


## Un fichier de test pour valider le tous

La phase de test est indispensable pour valider l’espace utilisateur de votre application.

On test donc :

Les routes

Les champs

Les requêtes HTTP pour l’inscription, la connexion et le profile

```
import assert from *node:assert/strict
import {after, test} from "node:t
import {mkdtemp, readFile, rm} from
import os from "ni 0s";
import path from
import express from
const data_directory :swing = await mkdtemp(path.join(os.tmpdir(), *jwt-fullstack-auth-*));
process.env.DATA_FILE_PATH = path.join(data_directory,
process.env.JWT_SECRET = "test-jwt-secret”;
const {default: router :Router } = await import(®../src/routes/router.js*);
const app :Express = express();
app.use(express.json());
app.use(router);
const server :Sever = app.listen( port: 0);
const base_url :sting =
after( fn: async () :Promise<void> => {
await new Promise( executor (resolve, reject) :any|Server<.> => server.close( callback: error :Eror| undefined => error ? reject(error) : resolve()));
await rm(data_directory, options: {recursive: true, force: truel);
test( name: "the login form submits named fields and displays API fn: async () :Promise<void> => {
const login_page :sting = await readFile(new URL("../../frontend/login.html*, import.meta.url), options: *utf-8");
const auth_client :sting = await readFile(new URL("../../frontend/js/auth.js*, import.meta.url), options:
assert.match(login_page, regExp:
assert.match(login_page, regExp:
assert.match(login_page, regExp: /data\.error/);
assert.match(avth_client,
assert.doesNotMatch(auth_client, regExp:
```


## backend/src/test/auth.test.js -> registration

```
test( name: "registration, normalized login, and authenticated profile work end to fn: async () :Promise<void> => {
const register_response :Response = await fetch( input: init: {
method: "POST",
headers: {"Content-Type®: "application/json"},
body: JSON.stringify( value: {email: password: "correct-horse-battery"}),
assert.equal(register_response.status, expected: 201);
const login_response :Response = await fetch( input init: {
method: "POST",
headers:
body: JSON.stringify( value: {email: * USERQEXAMPLE.COM *, password:
assert.equal(login_response.status, expected: 200);
const login_data = await login_response.json();
assert.ok(login_data.token);
assert.equal(login_data.user.email, expected:
const profile_response :Response = await fetch( input init {
headers: {Authorization: "Bearer ${login_data.token}'},
assert.equal(profile_response.status, expected: 200);
const profile_data = await profile_response.json();
assert.equal(profile_data.user.id, login_data.user.id);
assert.equal(profile_data.user.email, expected:
```


## backend/src/test/auth.test.js -> login

```
test( name: "login rejects missing input and invalid credentials safely”, fn: async () :Promise<void> => {
const missing_body_response :Response = await fetch( input: init: {
method: "POST",
headers: {"Content-Type": "application/json"},
5
assert.equal(missing_body_response.status, expected: 460);
const wrong_password_response :Response = await fetch( input: init: {
method: "POST",
headers:
body: JSON.stringify( value: {email: password: "incorrect-password"}),
assert.equal(wrong_password_response.status, expected: 401);
wrong_password_response.json(), expected: {error: "Vos identifiants sont
"scripts": {
"test": "node --test backend/test/auth.test.js",
"start": "nodemon
```


## Coté frontend : frontend/index.html

```
<!DOCTYPE html>
3 vues : <html lang="en">
<head>
<meta charset="UTF-8">
frontend/index.html <meta content="width=device-width, initial-scale=1.8" />
<link rel="stylesheet" href="css/bootstrap.css"/>
<link rel="stylesheet" href="css/styles.css" />
frontend/login.html <title>JS - Accueil -</title>
</head>
<body>
frontend/register.html <header class="bg-dark
<nav class="d-flex justify-content-between align-items-center p-1">
<a class="d-flex align-items-center btn
Et une passerelle JavaScript : <div id="nav-auth® class="d-flex align-items-center®></div>
</nav>
frontend/js/auth.js <section class=fcontainer
<hl class="text-info">Accueil</h1>
<p ...</p>
Index.html -> appel le script :
</section>
<script
frontend/js/auth.js
import {init_navbar} from
init_navbar();
</script> Et la fonction : init_navbar()
</body>
</html>
```


## frontend/login.html

```
<script type="module">
Amport {init_navbar, set_token} fron "/js/auth.
init_navbarO;
const form locument .getELementById("Login-form <IDOCTYPE
const message = document
<html Lang="en*> //Soumission du formulaire
<head> form.addEventListener("submit", async (e) => {
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0" /> message.textContent =
rel="stylesheet" href="css/bootstrap.css"/>
<link rel="stylesheet" href="css/styles.css" /> const forn_data = new FormData(form); //Récupération des données du formulaire
<title>JS - Connexion -</title> //Stock des données du formulaire dans le corps de la requête = objet body
const body { </head>
email: form_data.getC'email'),
passnord: form_data.get('passuord')
bg-dark p-2*> H
-flex justify -between align-i p-1°> try {
<a href="/index.html" class="d-flex align-it btn y //Si ca match => on redirige vers profite
<div id="nav-auth" class="d-flex align-itens-center*></div> const res = awaît fetch("/Loain", {
</nav> method:
header:
section class="container w-50 mt-5"> “application/json*
H <h1 class="text-warning">Connexion</h1>
body: JSON.stringify(body) <form
<i
<div class="form-group"> const data = await res.json();
<label for="email">Email</Label>
<input type="email" class="form-control" id="email" name="email" aria-describedby="emailHelp" placeholder="Votre required> message.textContent = data.error || data.message || “Connexion refusée
</div> return;
<div class="form-group">
<label for="passuord">Mot de passe</Label> //Sinon on mutte Le token
<input type="password" class="form-control" password* name=*password* placeholder=*Votre mot de passe" required> set_token(data.token) ;
redirige profite </div> vers
window.Location.href = "/index.html
<button type="submit" class="btn y mt-3">Se /button
Featch (error){
<p id="message" class="text-danger"></p> ! message.textContent = "Une erreur est survenue sur le réseau
</form>
</section>
```


## frontend/register.html

```
<script type="module”> html>
import { init_navbar } from
<ntml lang="en">
<head> init_navbar();
<meta charset="UTF-8
const form = <meta name="viewport® content="width=device-width, initial-scale=1.8" />
document. const message =
<link rel; href: /b ap.css*/> y
<link /> async (ge) => {
<title>Title</title>
message. textContent =
</head>
const = new ForaData(fors);
<body> const body = {
<header class="bg-dark email:
password:
*display:flex; justify-content:space-between; align-items:center; padding:12px;*>
/index.html* class="d-flex align-items-center btn btn-secondary®>Accueil</a> //console.
<div id="nav-auth* style="display:flex; gap:12px; align-items:cent: ></div> try {
Adapte le chemin si besoin (ex: /api/register ou /auth/register) </nav>
const res = await fetch("/register”, {
</header>
headers: { "Content-Type": “application/json” },
<section class="container w-50 mt-5°> body: JSON. stringify(body), bh:
<n1
<form id="register-form">
<div const data = await res.json();
iF (res.ok) { <label>Email : </label>
= data.error || “Erreur d’inscription.”;
<input type="email® required /> return;
</div>
<div class="form-group"> console. log(data);
<label>Mot de passe : </lal B réussie, vers Login. .
<input class="form-control” type="password” minlength="8" required /> setTimeout(() = {
</div> window. =
<button type="submit® class="btn btn-warning mt-3">Créer un compte</button>
</form> message. textContent = “Erreur réseau.
<p
</section>
</body>
</ntal>
```


## La passerelle Back -> Front : frontend/js/auth.js

On récupère la clé du JWT depuis

localStorage lors de l’inscription

On utilise de accesseur (getter) et un

```
VS
Ce fichier gère le JWT dans localStorage, vérifie l'état de connexion via :
/profile (ou
la route protégée de ton router.js), et affiche Login (et Register) si déconnecté, ou Logout si connecté :
*/
const TOKEN_KEY :string = “jwt_token"; // Clé pour stocker le JWT dans localStorage
export const get_token = () :sting => {
return LocalStorage.getItem(TOKEN_KEY); // Récupère le JWT stocké dans localstorage
```

mutateur (setter) pour manipuler le

```
+
//1. Mutter le token
```

tableau associatif (Clé -> Valeur)

```
export const set_token = (token) :void => { Show usages
localStorage.setItem(TOKEN_KEY, token);
+
```

On ajoute une fonction pour

supprimer le jeton

```
//1. BIS
export const clear_token = () :void => { nousages
TocalStorage.removeItem(TOKEN_KEY) ;
+
```

Une autre fonction pour ce

```
//2. Fonction de deconnexion
export const Logout = () :void => { Show usages
```

déconnecté et détruire le jeton et

```
;
//Redirige vers la page d'accueil
```

une redirection vers la page

d’accueil

```
window.location.href = "/login.html";
```


## La passerelle Back -> Front : frontend/js/auth.js

```
//3. Recuperer 1'utilisateur connecté //4. Initialisé la navbar
export const get_current_user = async () :Promise<..> =>{ Show usages export const init_navbar = async () :Promise<void> => { Show usages
const token :sting = get_token(); const container :HTMLElement = document.getElementById( elementid: *nav-auth®);
if('token) return null; const welcome_element : HTMLElement = document.getElementById( elementid: "welcome-message”);
try {
const res :Response = await fetch( input: init: { if(!container) return;
headers: { const user = await get_current_user(); //Recuperer utilisateur connecté
Authorization: “Bearer ${token}"
if (user){ },
container.innerHTHL =
b;
}</span>
<button class="btn btn-success mx-3" id="logout-btn*>Deconnexion</button>
localStorage.removeItem(TOKEN_KEY);
return null;
//Le bouton de deconnexion
elementid: type: "click", logout);
const data = await res.json(); on est connecté
return data.user ?? data; if(welcome_element){
Yeateh (error){ welcome_element.textContent = ‘Bienvenue :
return null; +
else
container.innerHTHL =
<a class="btn btn-success href="/login.html">Connexion</a>
<a class="btn btn-info" href="/register.html*>Inscription</a>
//5. Helper function to escape HTML
const escapeHtml = (value) :sting =>{ Show usages if(welcome_element){
return String( value: value ?? **) welcome_element.textContent = "Vous n'étes pas connecté’;
<*,
searchValue: *>*, replaceValue: "&gt;")
searchValue: '*', replaceValue:
```


## Test et résultat :

```
PS C:\Mic_Works\Projets_JS\JWT_Fullstack> npm test
```

Lancer les tests : npm test

```
npm notice run jwt_fullstack@1.0.0 test
npm notice run node --test backend/test/auth.test.js
the login form submits named fields and displays API errors (17.18
Utilisateur créé avec succès {
```

Lancer l’application : npm start

```
id:
email: 'user@example.com',
role: ‘user’,
```

[Par défaut : http://localhost:3000/index.html](http://localhost:3000/index.html)

```
createdAt: '2026-12-03T11:22:40.834Z"
registration, normalized login, and authenticated profile work end to end (244
```

Aucun utilisateur n’est connecté

[nodemon] starting ‘node

```
Login rejects missing input and invalid credentials safely (79.7238m
tests 3
suites 0
pass 3
fail 0
cancelled 0
```

Serveur backend démarré sur Le port

```
skipped 0
todo 0
duration_ms 654.6269
```

## Accueil

Vous n'êtes pas connecté


## frontend/register.html

## Inscription


## frontend/login.html

Email

test@test.fr

Mot de passe

## Accueil

Bienvenue : test@test.fr
