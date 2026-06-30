# Spring Boot + Angular Multimodule Project

Projet Maven multimodule qui empaquette une application Angular dans un JAR Spring Boot.

## Structure

```
spring-angular-app/
├── pom.xml                 # Parent Maven
├── backend/                # Spring Boot (API + JAR exécutable)
│   └── src/main/resources/static/   # Fichiers Angular (build prod)
└── frontend/               # Application Angular
```

## Fonctionnement

1. Le module **frontend** compile Angular en production (`npm run build`).
2. Les fichiers HTML, CSS et JS sont générés dans `backend/src/main/resources/static/`.
3. Le module **backend** empaquette ces fichiers statiques dans le JAR Spring Boot.
4. L'API `GET /api/message` renvoie le texte affiché sur la page d'accueil.

## Prérequis

- Java 21+
- Maven 3.8+
- Node.js 22+ (uniquement pour le développement frontend en local)

## Build production (tout-en-un)

Depuis la racine du projet :

```bash
mvn clean package
```

Lancer l'application :

```bash
java -jar backend/target/backend-1.0.0-SNAPSHOT.jar
```

Ouvrir [http://localhost:8080](http://localhost:8080) — le texte **your app is running** est centré et provient du backend.

## Développement

Terminal 1 — backend :

```bash
cd backend
mvn spring-boot:run
```

Terminal 2 — frontend avec proxy vers l'API :

```bash
cd frontend
npm install
npm start
```

Ouvrir [http://localhost:4200](http://localhost:4200).

## API

| Méthode | URL           | Réponse                          |
|---------|---------------|----------------------------------|
| GET     | `/api/message` | `{ "text": "your app is running" }` |

## Déploiement cloud gratuit (Render + CI/CD)

Ce projet est prêt pour un déploiement automatique sur [Render](https://render.com) (offre gratuite) avec un pipeline GitHub Actions.

### Ce que vous obtenez

- **https://votre-app.onrender.com/** affiche la page d'accueil avec le message centré
- Chaque push sur `main` ou `master` déclenche build + tests + déploiement
- Possibilité d'ajouter un domaine personnalisé (`www.myapp.com`)

### Étape 1 — Créer le service Render

1. Créez un compte sur [render.com](https://render.com)
2. **New → Blueprint** (ou **Web Service**)
3. Connectez votre dépôt GitHub
4. Définissez le **Root Directory** : `spring-angular-app`
5. Render détecte le `Dockerfile` et `render.yaml`
6. Plan : **Free**
7. Créez le service

> Sur l'offre gratuite, le service s'endort après ~15 min d'inactivité. Le premier chargement peut prendre 30–60 secondes.

### Étape 2 — Configurer le pipeline GitHub Actions

1. Dans Render : **Settings → Deploy Hook** → copiez l'URL
2. Dans GitHub : **Settings → Secrets and variables → Actions**
3. Ajoutez le secret : `RENDER_DEPLOY_HOOK` = l'URL du Deploy Hook
4. (Optionnel) Créez l'environnement `production` dans GitHub pour suivre les déploiements

À chaque push sur `main`/`master` dans `spring-angular-app/` :

1. **build-and-test** — `mvn clean package`
2. **docker** — build de l'image Docker
3. **deploy** — déclenchement du déploiement Render

### Étape 3 — Domaine personnalisé (www.myapp.com)

1. Render : **Settings → Custom Domains** → ajoutez `www.myapp.com`
2. Chez votre registrar DNS, créez un enregistrement **CNAME** :
   - Nom : `www`
   - Valeur : l'URL fournie par Render (ex. `spring-angular-app.onrender.com`)
3. Pour le domaine racine `myapp.com`, Render propose une redirection ou un enregistrement **ALIAS/ANAME**

La racine du site (`/`) sert `index.html` Angular ; le message est chargé depuis `/api/message`.

### Test Docker en local

```bash
docker build -t spring-angular-app .
docker run -p 8080:8080 -e PORT=8080 spring-angular-app
```

Ouvrir [http://localhost:8080](http://localhost:8080).

### Alternatives gratuites

| Plateforme | Avantage |
|------------|----------|
| [Render](https://render.com) | Simple, Docker, domaine custom, déploiement auto |
| [Fly.io](https://fly.io) | Bon pour Docker, CLI `fly deploy` |
| [Railway](https://railway.app) | Crédits gratuits mensuels |

Le `Dockerfile` fourni fonctionne sur toutes ces plateformes.

