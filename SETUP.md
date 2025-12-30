# Guide d'Installation et Configuration

## Prérequis

- Node.js 18+ installé
- MongoDB installé localement OU compte MongoDB Atlas
- Git installé

## Installation

### 1. Installer les dépendances

```bash
# À la racine du projet
npm run install:all
```

Cette commande installe :
- Les dépendances racine
- Les dépendances du serveur (backend)
- Les dépendances du client (frontend)

### 2. Configuration MongoDB

#### Option A : MongoDB Local

1. Installez MongoDB sur votre machine
2. Démarrez le service MongoDB
3. L'URI par défaut sera : `mongodb://localhost:27017/ffg-robot-cafe`

#### Option B : MongoDB Atlas (Cloud)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créez un cluster gratuit
3. Récupérez l'URI de connexion
4. Utilisez cette URI dans votre `.env`

### 3. Configuration des variables d'environnement

#### Backend (`server/.env`)

Créez le fichier `server/.env` :

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ffg-robot-cafe
JWT_SECRET=votre_secret_jwt_super_securise_changez_moi
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
ADMIN_EMAIL=admin@ffg-robot-cafe.com
ADMIN_PASSWORD=admin123456
```

**Note pour Gmail** : Vous devrez générer un "Mot de passe d'application" dans les paramètres de sécurité de votre compte Google.

#### Frontend (`client/.env.local`)

Créez le fichier `client/.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Créer l'utilisateur admin

```bash
cd server
node utils/createAdmin.js
```

### 5. (Optionnel) Ajouter des produits de démo

```bash
cd server
node scripts/seedProducts.js
```

### 6. Démarrer l'application

#### Mode développement (frontend + backend simultanément)

```bash
# À la racine
npm run dev
```

#### Mode développement séparé

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### 7. Accéder à l'application

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000/api
- **Health Check** : http://localhost:5000/api/health

## Fonctionnalités

### ✅ Implémentées

- ✅ Authentification utilisateur (inscription/connexion)
- ✅ Gestion des produits (CRUD)
- ✅ Système de devis automatisé avec génération PDF
- ✅ Système de commandes
- ✅ Formulaire de contact avec réponse automatique par email
- ✅ Panel admin avec statistiques
- ✅ Design futuriste noir/vert
- ✅ Support bilingue (FR/EN)
- ✅ Responsive design

### 🔄 À venir

- Interface admin complète (gestion produits, commandes, devis)
- Upload d'images pour les produits
- Système de paiement
- Notifications en temps réel
- Dashboard utilisateur

## Dépannage

### Erreur de connexion MongoDB

Vérifiez que :
- MongoDB est démarré (si local)
- L'URI dans `.env` est correcte
- Les credentials MongoDB Atlas sont valides (si cloud)

### Erreur d'authentification email

Pour Gmail :
1. Activez l'authentification à deux facteurs
2. Générez un "Mot de passe d'application"
3. Utilisez ce mot de passe dans `EMAIL_PASS`

### Port déjà utilisé

Changez le `PORT` dans `server/.env` ou arrêtez le processus utilisant le port 5000.

## Support

Pour toute question, consultez la documentation dans le README.md principal.

