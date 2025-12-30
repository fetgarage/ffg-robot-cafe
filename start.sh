#!/bin/bash
echo "🚀 Démarrage FFG Robot Cafe"
echo ""

# Vérifier si les dépendances sont installées
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm run install:all
    if [ $? -ne 0 ]; then
        echo "❌ Erreur lors de l'installation"
        exit 1
    fi
fi

# Vérifier les fichiers .env
if [ ! -f "server/.env" ]; then
    echo "⚠️  Fichier server/.env manquant"
    echo "Créez-le à partir de server/.env.example"
    exit 1
fi

if [ ! -f "client/.env.local" ]; then
    echo "⚠️  Fichier client/.env.local manquant"
    echo "Créez-le à partir de client/.env.local.example"
    exit 1
fi

echo "✅ Démarrage du serveur et du client..."
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5000/api"
echo ""

npm run dev

