# FFG - Robot Café Platform

Plateforme moderne et sécurisée pour la vente et la location de machines robot café.

## 🚀 Fonctionnalités

- **Design futuriste** : Interface moderne avec thème noir et vert
- **Bilingue** : Support français et anglais
- **E-commerce sécurisé** : Système de vente et location
- **Automatisation** : Génération automatique de devis et réponses par email
- **Panel Admin** : Gestion complète des produits, commandes et utilisateurs
- **Sécurité** : Authentification JWT, validation des données, protection CSRF

## 🛠️ Technologies

- **Frontend** : Next.js 14, React, Tailwind CSS
- **Backend** : Node.js, Express, MongoDB
- **Authentification** : JWT
- **Email** : Nodemailer
- **PDF** : PDFKit pour génération de devis

## 📦 Installation

```bash
# Installer toutes les dépendances
npm run install:all

# Configurer les variables d'environnement
cp server/.env.example server/.env
cp client/.env.example client/.env.local

# Démarrer en mode développement
npm run dev
```

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ffg-robot-cafe
JWT_SECRET=votre_secret_jwt_super_securise
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🚀 Déploiement

1. Initialiser Git : `git init`
2. Ajouter le remote GitHub
3. Push : `git push -u origin main`

## 📝 License

MIT

