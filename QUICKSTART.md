# 🚀 Démarrage Rapide

## Installation en 3 étapes

### 1. Configuration automatique

**Windows (PowerShell):**
```powershell
.\setup.ps1
```

**Linux/Mac (Bash):**
```bash
chmod +x setup.sh
./setup.sh
```

**Ou manuellement:**
```bash
npm run install:all
```

### 2. Configuration MongoDB

**Option A - MongoDB Local:**
- Installez MongoDB
- Démarrez le service
- L'URI par défaut fonctionnera: `mongodb://localhost:27017/ffg-robot-cafe`

**Option B - MongoDB Atlas (Cloud):**
- Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Créez un cluster gratuit
- Récupérez l'URI de connexion
- Modifiez `MONGODB_URI` dans `server/.env`

### 3. Configuration Email (Gmail)

1. Activez l'authentification à deux facteurs sur votre compte Google
2. Générez un "Mot de passe d'application" dans les paramètres de sécurité
3. Utilisez ce mot de passe dans `EMAIL_PASS` dans `server/.env`

### 4. Créer l'admin et démarrer

```bash
# Créer l'utilisateur admin
cd server
npm run create-admin

# (Optionnel) Ajouter des produits de démo
npm run seed-products

# Retour à la racine et démarrer
cd ..
npm run dev
```

### 5. Accéder à l'application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Compte Admin**: 
  - Email: `admin@ffg-robot-cafe.com`
  - Password: `admin123456`

⚠️ **Changez le mot de passe admin après la première connexion !**

## 🐛 Dépannage

### Erreur "MongoDB connection failed"
- Vérifiez que MongoDB est démarré (si local)
- Vérifiez l'URI dans `server/.env`
- Testez la connexion: `mongosh "mongodb://localhost:27017/ffg-robot-cafe"`

### Erreur "Email send failed"
- Vérifiez vos credentials Gmail dans `server/.env`
- Utilisez un "Mot de passe d'application" (pas votre mot de passe normal)
- Vérifiez que l'authentification à deux facteurs est activée

### Port déjà utilisé
- Changez le `PORT` dans `server/.env`
- Ou arrêtez le processus utilisant le port 5000

## 📚 Documentation complète

- **SETUP.md** : Guide d'installation détaillé
- **DEPLOY.md** : Guide de déploiement
- **GITHUB_SETUP.md** : Instructions GitHub

