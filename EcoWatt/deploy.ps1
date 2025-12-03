# EcoWatt Netlify Deployment Script
# Run this script in PowerShell: .\deploy.ps1

Write-Host "🚀 Starting EcoWatt Deployment to Netlify..." -ForegroundColor Green

# Check if Netlify CLI is installed
if (-not (Get-Command netlify -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Netlify CLI not found. Installing..." -ForegroundColor Yellow
    npm install -g netlify-cli
}

# Build frontend
Write-Host "📦 Building frontend..." -ForegroundColor Cyan
Set-Location frontend
npm run build
Set-Location ..

# Initialize Netlify (interactive - you'll need to answer prompts)
Write-Host "🔧 Initializing Netlify project..." -ForegroundColor Cyan
Write-Host "   When prompted, choose: 'Create & configure a new project'" -ForegroundColor Yellow
netlify init

# Deploy to production
Write-Host "🌐 Deploying to production..." -ForegroundColor Cyan
netlify deploy --prod

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "⚠️  Don't forget to set environment variables in Netlify Dashboard!" -ForegroundColor Yellow
Write-Host "   See NETLIFY-ENV-VARS.txt for the list of variables to add." -ForegroundColor Yellow








