# DS2 – Repair and Reconditioning Management API

## 1. Description du projet

Ce projet consiste à développer une API REST pour une société spécialisée dans la réparation et le reconditionnement des appareils électroniques.

L'application permet aux administrateurs de gérer les utilisateurs et le stock des pièces détachées, tandis que les techniciens peuvent enregistrer des appareils et effectuer des interventions de réparation.

## 2. Technologies utilisées

- Node.js
- NestJS
- TypeScript
- MySQL
- TypeORM
- JWT (JSON Web Token)
- Bcrypt
- DTOs et Guards

## 3. Structure du projet

```text
ds2/
├── backend/
│   └── src/
│       ├── auth/
│       ├── users/
│       ├── parts/
│       ├── devices/
│       └── interventions/
├── postmantest_capture/
├── DB.sql
└── README.md
```

## 4. Fonctionnalités

### Module 1 : Authentification & Users

- Inscription des utilisateurs.
- Connexion avec email et mot de passe.
- Génération d'un token JWT.
- Hachage des mots de passe avec Bcrypt.
- Gestion des rôles ADMIN et TECH.
- Création des comptes administrateurs réservée aux admins.
- Consultation du profil selon les autorisations.

### Module 2 : Gestion du Stock (Parts)

- Consulter la liste des pièces détachées.
- Ajouter une nouvelle pièce.
- Modifier le stock et le prix.
- Supprimer une pièce.
- Réserver les opérations de gestion du stock aux administrateurs.

### Module 3 : Gestion des Appareils (Devices)

- Enregistrer un nouvel appareil.
- Consulter la liste des appareils.
- Supprimer une fiche appareil avec un compte administrateur.
- Gérer le statut de l'appareil : PENDING, REPAIRING, READY.
- Gérer le grade de l'appareil : A, B, C, NONE.

### Module 4 : L'Atelier (Interventions)

- Créer une intervention avec un compte technicien.
- Associer l'intervention à un appareil.
- Affecter automatiquement le technicien connecté à l'intervention.
- Associer les pièces détachées utilisées.
- Vérifier la disponibilité du stock avant la création.
- Décrémenter automatiquement le stock après une intervention réussie.
- Mettre le statut de l'appareil à REPAIRING.
- Utiliser une transaction pour garantir la cohérence des données.

## 5. Base de données

Le projet utilise MySQL avec TypeORM.

Les principales entités sont :

- **User** : email, password, username, role.
- **SparePart** : name, stock, price.
- **Device** : serialNumber, brand, model, status, grade.
- **Intervention** : date, description, device, technician et spare parts.

Le fichier `DB.sql` contient la base de données du projet.

## 6. Installation et exécution

### Cloner le projet

```bash
git clone https://github.com/yahyabasti/ds2.git
cd ds2/backend
```

### Installer les dépendances

```bash
npm install
```

### Configuration de la base de données

- Démarrer le serveur MySQL.
- Importer le fichier `DB.sql` situé dans le dossier principal.
- Configurer les paramètres de connexion MySQL dans le fichier `.env`.

### Lancer le serveur

```bash
npm run start:dev
```

## 7. Tests avec Postman

Les tests suivants ont été réalisés :

| Test | Résultat |
|---|---|
| Création d'une intervention par TECH | Succès |
| Tentative de création d'une intervention par ADMIN | 403 Forbidden |
| Création d'une intervention avec stock insuffisant | 400 Bad Request |
| Diminution du stock après intervention | De 10 à 9 |
| Vérification du stock après échec | Stock inchangé à 9 |
| Vérification du statut de l'appareil | REPAIRING |

Les captures des tests sont disponibles dans le dossier `postmantest_capture`.

## 8. Membres du projet

- Yahya Basti – yahyabasti65@gmail.com
- Chayma Hosni – chayma.hosni009@gmail.com

## 9. Dépôt GitHub

https://github.com/yahyabasti/ds2
