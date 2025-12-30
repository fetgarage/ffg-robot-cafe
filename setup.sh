#!/bin/bash
# Script de configuration automatique pour FFG Robot Café
# Bash Script

echo "🚀 Configuration FFG Robot Café"
echo ""

# Vérifier Node.js
echo "Vérification de Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installé: $NODE_VERSION"
else
    echo "❌ Node.js n'est pas installé. Installez Node.js 18+ depuis https://nodejs.org"
    exit 1
fi

# Vérifier Git
echo "Vérification de Git..."
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo "✅ Git installé: $GIT_VERSION"
else
    echo "⚠️  Git n'est pas installé (optionnel)"
fi

echo ""
echo "📦 Installation des dépendances..."

# Installer les dépendances
npm run install:all

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de l'installation des dépendances"
    exit 1
fi

echo "✅ Dépendances installées"
echo ""

# Créer les fichiers .env s'ils n'existent pas
echo "📝 Configuration des variables d'environnement..."

if [ ! -f "server/.env" ]; then
    echo "Création de server/.env..."
    if [ -f "server/.env.example" ]; then
        cp server/.env.example server/.env
    else
        cat > server/.env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ffg-robot-cafe
JWT_SECRET=changez_moi_avec_un_secret_super_securise_$(shuf -i 1000-9999 -n 1)
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
ADMIN_EMAIL=admin@ffg-robot-cafe.com
ADMIN_PASSWORD=admin123456
EOF
    fi
    echo "✅ server/.env créé"
    echo "⚠️  Modifiez server/.env avec vos vraies valeurs !"
else
    echo "✅ server/.env existe déjà"
fi

if [ ! -f "client/.env.local" ]; then
    echo "Création de client/.env.local..."
    if [ -f "client/.env.local.example" ]; then
        cp client/.env.local.example client/.env.local
    else
        echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > client/.env.local
    fi
    echo "✅ client/.env.local créé"
else
    echo "✅ client/.env.local existe déjà"
fi

echo ""
echo "✅ Configuration terminée !"
echo ""
echo "Prochaines étapes:"
echo "1. Modifiez server/.env avec vos vraies valeurs (MongoDB, Email, etc.)"
echo "2. Assurez-vous que MongoDB est démarré"
echo "3. Créez l'admin: cd server && npm run create-admin"
echo "4. (Optionnel) Ajoutez des produits: cd server && npm run seed-products"
echo "5. Démarrez: npm run dev"
echo ""

