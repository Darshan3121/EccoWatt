# EcoWatt - Netlify Deployment Guide

## 🚀 Quick Deploy Steps

### 1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

### 2. Login to Netlify
```bash
netlify login
```

### 3. Install Function Dependencies
```bash
cd netlify-functions
npm install
cd ..
```

### 4. Build Frontend
```bash
cd frontend
npm install
npm run build
cd ..
```

### 5. Initialize Netlify Project
```bash
netlify init
```
- Choose "Create & configure a new site"
- Enter a site name (or leave blank for auto-generated)
- Choose your team (if applicable)

### 6. Set Environment Variables in Netlify Dashboard

Go to: **Site settings → Environment variables** and add:

```
ELECTRICITY_MAPS_API_KEY=SiJuPP6vHcWuceq5KNj9
ELECTRICITY_MAPS_ZONE=IN
ELECTRICITY_MAPS_BASE_URL=https://api-access.electricitymaps.com/free-tier/carbon-intensity/latest

OPENWEATHER_API_KEY=5bedf2db2e6a887a19907e536f30705d
OPENWEATHER_LAT=19.0760
OPENWEATHER_LON=72.8777
OPENWEATHER_BASE_URL=https://api.openweathermap.org/data/3.0/onecall

OPEN_METEO_BASE_URL=https://api.open-meteo.com/v1/forecast
OPEN_METEO_LAT=19.0760
OPEN_METEO_LON=72.8777
```

### 7. Deploy to Preview
```bash
netlify deploy
```

### 8. Deploy to Production
```bash
netlify deploy --prod
```

## 📁 Project Structure

```
EcoWatt/
├── frontend/          # React + Vite frontend
│   ├── src/
│   └── dist/          # Build output (auto-generated)
├── netlify-functions/ # Serverless functions
│   ├── carbon.js
│   ├── weather.js
│   ├── iot.js
│   └── open-meteo.js
└── netlify.toml       # Netlify configuration
```

## 🔧 Configuration

- **Build command**: `cd frontend && npm install && npm run build`
- **Publish directory**: `frontend/dist`
- **Functions directory**: `netlify-functions`

## 🌐 API Endpoints

After deployment, your APIs will be available at:
- `https://your-site.netlify.app/api/carbon`
- `https://your-site.netlify.app/api/weather`
- `https://your-site.netlify.app/api/iot`
- `https://your-site.netlify.app/api/open-meteo`

## 📝 Notes

- The frontend automatically uses `/api` paths in production (Netlify Functions)
- In development, it uses `http://localhost:5000/api` (local Express server)
- Make sure all environment variables are set in Netlify dashboard before deploying








