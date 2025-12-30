# FFG - Robot Café Platform

Plateforme moderne et sécurisée pour la vente et la location de machines robot café.

## 🚀 Fonctionnalités

- **Design futuriste** : Interface moderne avec thème noir et vert néon
- **Bilingue** : Support français et anglais avec basculement en temps réel
- **E-commerce sécurisé** : Système de vente et location
- **Automatisation** : Génération automatique de devis PDF et réponses par email
- **Panel Admin** : Dashboard avec statistiques et gestion complète
- **Sécurité** : Authentification JWT, validation des données, rate limiting, Helmet

## 🛠️ Technologies

- **Frontend** : Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend** : Node.js, Express, MongoDB, Mongoose
- **Authentification** : JWT avec cookies sécurisés
- **Email** : Nodemailer (réponses automatiques)
- **PDF** : PDFKit (génération de devis)
- **UI** : Design futuriste avec animations et effets néon

## 📦 Installation Rapide

```bash
# 1. Installer toutes les dépendances
npm run install:all

# 2. Configurer les variables d'environnement
# Créez server/.env et client/.env.local (voir SETUP.md)

# 3. Créer l'utilisateur admin
cd server && npm run create-admin

# 4. (Optionnel) Ajouter des produits de démo
cd server && npm run seed-products

# 5. Démarrer en mode développement
cd .. && npm run dev
```

## 🔧 Configuration

Voir **SETUP.md** pour la configuration détaillée.

### Variables d'environnement essentielles

**Backend** (`server/.env`) :
- `MONGODB_URI` : URI de connexion MongoDB
- `JWT_SECRET` : Secret pour les tokens JWT
- `EMAIL_USER` / `EMAIL_PASS` : Credentials email (Gmail avec mot de passe d'application)

**Frontend** (`client/.env.local`) :
- `NEXT_PUBLIC_API_URL` : URL de l'API backend

## 🚀 Déploiement sur GitHub

Voir **GITHUB_SETUP.md** pour les instructions complètes.

### Étapes rapides :

1. Créer un nouveau repository sur GitHub
2. Connecter le repository local :
   ```bash
   git remote add origin https://github.com/VOTRE_USERNAME/ffg-robot-cafe.git
   git branch -M main
   git push -u origin main
   ```

## 📁 Structure du Projet

```
FFG/
├── client/                 # Frontend Next.js
│   ├── app/               # Pages et routes
│   ├── components/        # Composants React
│   ├── contexts/         # Contextes (Auth, Language)
│   └── package.json
├── server/                # Backend Express
│   ├── models/           # Modèles MongoDB
│   ├── routes/           # Routes API
│   ├── middleware/       # Middleware (auth)
│   ├── utils/            # Utilitaires (PDF, Email)
│   └── package.json
├── package.json          # Scripts principaux
├── README.md             # Ce fichier
├── SETUP.md              # Guide d'installation
├── DEPLOY.md             # Guide de déploiement
└── GITHUB_SETUP.md       # Instructions GitHub
```

## 🎨 Design

- **Couleurs** : Noir (#000) et Vert néon (#00ff00)
- **Police** : Orbitron (futuriste)
- **Effets** : Animations Framer Motion, effets glow, scrollbar personnalisée
- **Responsive** : Mobile-first, adaptatif

## 🔐 Sécurité

- Authentification JWT avec tokens sécurisés
- Validation des données (express-validator)
- Rate limiting (100 requêtes / 15 min)
- Helmet pour sécuriser les headers HTTP
- Protection CORS configurée
- Mots de passe hashés (bcrypt)

## 📧 Automatisation

- **Devis** : Génération automatique de PDF et envoi par email
- **Contact** : Réponse automatique par email à chaque message
- **Notifications** : Emails de confirmation pour toutes les actions importantes

## 👤 Compte Admin

Après avoir exécuté `npm run create-admin` :
- Email : `admin@ffg-robot-cafe.com` (configurable dans `.env`)
- Password : `admin123456` (configurable dans `.env`)

⚠️ **Changez le mot de passe après la première connexion !**

## 📝 Documentation

- **SETUP.md** : Guide d'installation détaillé
- **DEPLOY.md** : Guide de déploiement en production
- **GITHUB_SETUP.md** : Instructions pour créer le repository GitHub

## 🚧 Fonctionnalités à venir

- Interface admin complète (CRUD produits, commandes, devis)
- Upload d'images pour les produits
- Système de paiement intégré
- Notifications en temps réel
- Dashboard utilisateur personnalisé
- Historique des commandes et devis

## 📝 License

MIT

## 🆘 Support

Pour toute question ou problème :
1. Consultez SETUP.md pour l'installation
2. Consultez DEPLOY.md pour le déploiement
3. Vérifiez les logs du serveur et du client

