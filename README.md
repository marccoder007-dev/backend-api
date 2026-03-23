# TAF 1 : Développement d'une API REST de Gestion d'Articles (INF222)

Ce projet consiste en la réalisation d'une API Backend robuste utilisant l'architecture **MVC** (Modèle-Vue-Contrôleur) avec **Node.js**, **Express** et **MongoDB Atlas**. Il a été réalisé dans le cadre de l'Unité d'Enseignement INF222.

## 👤 Auteur
- **Nom :** KUMBAN MARC VIVIEN LONDONBELL
- **Cours :** Programmation Backend (INF222)
- **Date :** 23 Mars 2026

## 🚀 Fonctionnalités
L'API permet de gérer un cycle CRUD complet pour des articles :
- **Enregistrement** d'un article avec validation (ID, titre unique, contenu, auteur, catégorie).
- **Lecture** de tous les articles (avec filtrage possible).
- **Récupération** d'un article spécifique par son ID personnalisé.
- **Mise à jour** des informations d'un article.
- **Suppression** d'un article de la base de données.

## 🛠️ Technologies Utilisées
- **Node.js & Express** : Framework serveur.
- **MongoDB Atlas** : Base de données NoSQL hébergée sur le Cloud.
- **Mongoose** : Modélisation des données et validation des schémas.
- **Swagger (swagger-jsdoc & swagger-ui-express)** : Documentation interactive de l'API.
- **Dotenv** : Gestion des variables d'environnement.

## 📂 Structure du Projet (MVC)
```text
├── config/             # Configuration de la base de données
├── controllers/        # Logique métier (Contrôleurs)
├── models/             # Modèles Mongoose (Schémas)
├── routes/             # Définition des points de terminaison (Routes)
├── .env                # Variables d'environnement (non inclut sur GitHub)
├── app.js              # Configuration Express et Swagger
├── index.js            # Point d'entrée du serveur
└── package.json        # Dépendances du projet
