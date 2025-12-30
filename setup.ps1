# Script de configuration automatique pour FFG Robot Café
# PowerShell Script

Write-Host "🚀 Configuration FFG Robot Café" -ForegroundColor Green
Write-Host ""

# Vérifier Node.js
Write-Host "Vérification de Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js installé: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js n'est pas installé. Installez Node.js 18+ depuis https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Vérifier Git
Write-Host "Vérification de Git..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✅ Git installé: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Git n'est pas installé (optionnel)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow

# Installer les dépendances
npm run install:all

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erreur lors de l'installation des dépendances" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dépendances installées" -ForegroundColor Green
Write-Host ""

# Créer les fichiers .env s'ils n'existent pas
Write-Host "📝 Configuration des variables d'environnement..." -ForegroundColor Yellow

if (-not (Test-Path "server\.env")) {
    Write-Host "Création de server\.env..." -ForegroundColor Cyan
    Copy-Item "server\.env.example" "server\.env" -ErrorAction SilentlyContinue
    if (-not (Test-Path "server\.env")) {
        $envContent = @"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ffg-robot-cafe
JWT_SECRET=changez_moi_avec_un_secret_super_securise_$(Get-Random -Minimum 1000 -Maximum 9999)
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
ADMIN_EMAIL=admin@ffg-robot-cafe.com
ADMIN_PASSWORD=admin123456
"@
        Set-Content -Path "server\.env" -Value $envContent
        Write-Host "✅ server\.env créé" -ForegroundColor Green
        Write-Host "⚠️  Modifiez server\.env avec vos vraies valeurs !" -ForegroundColor Yellow
    }
} else {
    Write-Host "✅ server\.env existe déjà" -ForegroundColor Green
}

if (-not (Test-Path "client\.env.local")) {
    Write-Host "Création de client\.env.local..." -ForegroundColor Cyan
    Copy-Item "client\.env.local.example" "client\.env.local" -ErrorAction SilentlyContinue
    if (-not (Test-Path "client\.env.local")) {
        $envClientContent = @"
NEXT_PUBLIC_API_URL=http://localhost:5000/api
"@
        Set-Content -Path "client\.env.local" -Value $envClientContent
        Write-Host "✅ client\.env.local créé" -ForegroundColor Green
    }
} else {
    Write-Host "✅ client\.env.local existe déjà" -ForegroundColor Green
}

Write-Host ""
Write-Host "✅ Configuration terminée !" -ForegroundColor Green
Write-Host ""
Write-Host "Prochaines étapes:" -ForegroundColor Cyan
Write-Host "1. Modifiez server\.env avec vos vraies valeurs (MongoDB, Email, etc.)" -ForegroundColor White
Write-Host "2. Assurez-vous que MongoDB est démarré" -ForegroundColor White
Write-Host "3. Créez l'admin: cd server && npm run create-admin" -ForegroundColor White
Write-Host "4. (Optionnel) Ajoutez des produits: cd server && npm run seed-products" -ForegroundColor White
Write-Host "5. Démarrez: npm run dev" -ForegroundColor White
Write-Host ""

