@echo off
echo 🚀 Démarrage FFG Robot Cafe
echo.

REM Vérifier si les dépendances sont installées
if not exist "node_modules\" (
    echo 📦 Installation des dépendances...
    call npm run install:all
    if errorlevel 1 (
        echo ❌ Erreur lors de l'installation
        pause
        exit /b 1
    )
)

REM Vérifier les fichiers .env
if not exist "server\.env" (
    echo ⚠️  Fichier server\.env manquant
    echo Créez-le à partir de server\.env.example
    pause
    exit /b 1
)

if not exist "client\.env.local" (
    echo ⚠️  Fichier client\.env.local manquant
    echo Créez-le à partir de client\.env.local.example
    pause
    exit /b 1
)

echo ✅ Démarrage du serveur et du client...
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000/api
echo.

call npm run dev

