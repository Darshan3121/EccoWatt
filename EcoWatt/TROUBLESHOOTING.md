# 🔧 API Troubleshooting Guide

## Common Issues & Solutions

### 1. APIs Return 404 or "Function not found"

**Check:**
- ✅ Functions are in `netlify-functions/` directory
- ✅ Function files are named correctly: `carbon.js`, `weather.js`, `iot.js`, `open-meteo.js`
- ✅ Functions export `exports.handler`
- ✅ `netlify.toml` has correct redirects

**Fix:**
1. Rebuild and redeploy:
   ```bash
   cd frontend
   npm run build
   cd ..
   netlify deploy --prod
   ```

### 2. APIs Return 500 Error

**Most likely cause:** Missing environment variables

**Check in Netlify Dashboard:**
1. Go to: Site settings → Environment variables
2. Verify ALL these variables are set:
   - `ELECTRICITY_MAPS_API_KEY`
   - `ELECTRICITY_MAPS_ZONE`
   - `OPENWEATHER_API_KEY`
   - `OPEN_METEO_LAT`
   - `OPEN_METEO_LON`

**Fix:**
1. Add missing variables in Netlify Dashboard
2. Trigger a new deployment (Deploys → Trigger deploy)

### 3. APIs Return CORS Errors

**Check:**
- Functions should include CORS headers (already added in code)

**Fix:**
- Functions already have `'Access-Control-Allow-Origin': '*'` headers

### 4. Test Your Functions Directly

Test each function URL:
- `https://your-site.netlify.app/api/carbon`
- `https://your-site.netlify.app/api/weather`
- `https://your-site.netlify.app/api/iot`
- `https://your-site.netlify.app/api/open-meteo`

If these return 404, the redirects aren't working.
If they return 500, check environment variables.

### 5. Check Function Logs

1. Go to Netlify Dashboard → Functions
2. Click on a function name
3. Check "Logs" tab for errors

### 6. Verify Build Output

After deployment, check:
- Netlify Dashboard → Deploys → Latest deploy
- Look for "Functions" section - should show 4 functions
- Check build logs for any errors

## Quick Fix Checklist

- [ ] Environment variables set in Netlify Dashboard
- [ ] Functions directory is `netlify-functions` (not `functions`)
- [ ] `netlify.toml` has correct redirects
- [ ] Frontend built successfully (`frontend/dist` exists)
- [ ] Redeployed after making changes
- [ ] Checked function logs for errors

## Still Not Working?

1. Check browser console (F12) for errors
2. Check Network tab to see what URLs are being called
3. Verify the deployed site URL matches what you're testing
4. Try accessing functions directly: `https://your-site.netlify.app/.netlify/functions/carbon`








