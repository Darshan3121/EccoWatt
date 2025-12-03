# 🚀 EcoWatt Netlify Deployment - Manual Steps

Since Netlify CLI requires interactive prompts, follow these steps:

## Option 1: Use PowerShell Script (Recommended)

1. Open PowerShell in the EcoWatt directory
2. Run: `.\deploy.ps1`
3. Answer the prompts when `netlify init` runs:
   - Choose: **"Create & configure a new project"**
   - Enter a site name (or press Enter for auto-generated)
   - Choose your team (NEXA)

## Option 2: Manual Commands

```powershell
# 1. Navigate to project
cd C:\Users\joshi\OneDrive\Desktop\bit\EcoWatt

# 2. Build frontend (already done, but you can rebuild)
cd frontend
npm run build
cd ..

# 3. Initialize Netlify
netlify init
# When prompted:
#   - Choose: "Create & configure a new project"
#   - Site name: (your choice or auto-generated)
#   - Team: NEXA

# 4. Deploy to production
netlify deploy --prod
```

## ⚠️ IMPORTANT: Set Environment Variables

After deployment, you MUST set environment variables in Netlify Dashboard:

1. Go to: https://app.netlify.com
2. Click on your site
3. Go to: **Site settings → Environment variables**
4. Add each variable from `NETLIFY-ENV-VARS.txt`:
   - Click "Add a variable"
   - Enter the key and value
   - Set scope to "All scopes"
   - Save

**Required Variables:**
- `ELECTRICITY_MAPS_API_KEY`
- `ELECTRICITY_MAPS_ZONE`
- `OPENWEATHER_API_KEY`
- `OPEN_METEO_LAT`
- `OPEN_METEO_LON`
- (See NETLIFY-ENV-VARS.txt for complete list)

## ✅ After Setup

Your site will be live at: `https://your-site-name.netlify.app`

The APIs will work automatically once environment variables are set!

## 🔄 Re-deploy After Setting Variables

If you set variables after deployment, trigger a new deploy:
```powershell
netlify deploy --prod
```

Or go to Netlify Dashboard → Deploys → Trigger deploy








