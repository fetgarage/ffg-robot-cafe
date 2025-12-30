# Instructions pour créer le repository GitHub

## Étapes rapides

### 1. Créer le repository sur GitHub

1. Allez sur https://github.com/new
2. **Repository name** : `ffg-robot-cafe` (ou votre choix)
3. **Description** : "Plateforme de vente et location de machines robot café - Site futuriste avec backend et frontend"
4. **Visibilité** : Public ou Private (selon votre préférence)
5. **NE COCHEZ PAS** "Add a README file" (nous en avons déjà un)
6. Cliquez sur **"Create repository"**

### 2. Connecter votre repository local

Après avoir créé le repository, GitHub vous donnera des instructions. Utilisez celles-ci :

```bash
# Remplacez USERNAME par votre nom d'utilisateur GitHub
git remote add origin https://github.com/USERNAME/ffg-robot-cafe.git

# Vérifier
git remote -v
```

### 3. Pousser le code

```bash
# Définir la branche principale
git branch -M main

# Pousser vers GitHub
git push -u origin main
```

### 4. Vérification

Allez sur votre repository GitHub et vérifiez que tous les fichiers sont présents.

## Structure du repository

Le repository contient :

- ✅ **Backend complet** (Express, MongoDB, JWT, API REST)
- ✅ **Frontend Next.js** (React, TypeScript, Tailwind CSS)
- ✅ **Design futuriste** (noir/vert avec animations)
- ✅ **Système de devis automatisé** (génération PDF + email)
- ✅ **Panel admin** (statistiques et gestion)
- ✅ **Support bilingue** (FR/EN)
- ✅ **Sécurité** (authentification, validation, rate limiting)
- ✅ **Documentation complète** (README, SETUP, DEPLOY)

## Prochaines étapes après le push

1. Configurez les variables d'environnement (voir SETUP.md)
2. Installez les dépendances : `npm run install:all`
3. Créez l'admin : `cd server && npm run create-admin`
4. (Optionnel) Ajoutez des produits : `cd server && npm run seed-products`
5. Démarrez : `npm run dev`

## Déploiement

Pour déployer en production :

- **Frontend** : Vercel ou Netlify (recommandé pour Next.js)
- **Backend** : Heroku, Railway, ou VPS
- **Base de données** : MongoDB Atlas (gratuit jusqu'à 512MB)

Voir DEPLOY.md pour plus de détails.

