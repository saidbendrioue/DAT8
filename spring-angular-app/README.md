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
