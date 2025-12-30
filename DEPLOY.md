# Guide de Déploiement sur GitHub

## 1. Créer un nouveau repository sur GitHub

1. Allez sur [GitHub](https://github.com)
2. Cliquez sur "New repository"
3. Nommez-le : `ffg-robot-cafe` (ou le nom de votre choix)
4. Ne cochez **PAS** "Initialize with README" (le repo est déjà initialisé)
5. Cliquez sur "Create repository"

## 2. Connecter le repository local à GitHub

```bash
# Ajouter le remote (remplacez USERNAME par votre nom d'utilisateur GitHub)
git remote add origin https://github.com/USERNAME/ffg-robot-cafe.git

# Vérifier que le remote est bien configuré
git remote -v
```

## 3. Premier commit et push

```bash
# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit: Site FFG Robot Café avec backend et frontend"

# Pousser vers GitHub (branche main)
git branch -M main
git push -u origin main
```

## 4. Configuration des variables d'environnement

### Sur GitHub (pour le déploiement)

Si vous déployez sur Vercel/Netlify ou un serveur :

1. **Backend** : Créez un fichier `.env` dans `server/` avec :
```
PORT=5000
MONGODB_URI=votre_uri_mongodb
JWT_SECRET=votre_secret_super_securise
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app
FRONTEND_URL=https://votre-domaine.com
NODE_ENV=production
```

2. **Frontend** : Créez un fichier `.env.local` dans `client/` avec :
```
NEXT_PUBLIC_API_URL=https://votre-api.com/api
```

## 5. Installation et démarrage local

```bash
# Installer toutes les dépendances
npm run install:all

# Configurer MongoDB (local ou Atlas)
# Puis créer l'admin
cd server
node utils/createAdmin.js

# Optionnel : Ajouter des produits de démo
node scripts/seedProducts.js

# Démarrer en développement
cd ..
npm run dev
```

## 6. Structure du projet

```
FFG/
├── client/          # Frontend Next.js
├── server/          # Backend Express
├── package.json     # Scripts principaux
└── README.md        # Documentation
```

## 7. URLs importantes

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000/api
- **Health Check** : http://localhost:5000/api/health

## 8. Compte Admin par défaut

Après avoir exécuté `node server/utils/createAdmin.js` :
- Email : `admin@ffg-robot-cafe.com` (ou celui défini dans `.env`)
- Password : `admin123456` (ou celui défini dans `.env`)

⚠️ **Changez le mot de passe après la première connexion !**

