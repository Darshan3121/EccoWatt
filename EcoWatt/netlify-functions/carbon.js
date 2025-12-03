const axios = require('axios');

const ELECTRICITY_MAPS_BASE_URL =
  process.env.ELECTRICITY_MAPS_BASE_URL ||
  'https://api-access.electricitymaps.com/free-tier/carbon-intensity/latest';
const ELECTRICITY_MAPS_ZONE = process.env.ELECTRICITY_MAPS_ZONE || 'IN';
const ELECTRICITY_MAPS_API_KEY = process.env.ELECTRICITY_MAPS_API_KEY;

const normalizeTrend = (latestIntensity) => {
  if (!latestIntensity) {
    return [220, 225, 230, 235, 240, 245];
  }
  const deltas = [-25, -15, -5, 0, 10, 15];
  return deltas.map((delta) => Math.max(0, latestIntensity + delta));
};

exports.handler = async (event, context) => {
  if (!ELECTRICITY_MAPS_API_KEY) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ message: 'ELECTRICITY_MAPS_API_KEY missing. Set it in Netlify environment variables.' }),
    };
  }

  try {
    const { data } = await axios.get(ELECTRICITY_MAPS_BASE_URL, {
      params: { zone: ELECTRICITY_MAPS_ZONE },
      headers: { 'auth-token': ELECTRICITY_MAPS_API_KEY },
      timeout: 5000,
    });

    const responsePayload = {
      zone: data.zone,
      carbonIntensity: data.carbonIntensity,
      emissionFactorType: data.emissionFactorType,
      isEstimated: data.isEstimated,
      updatedAt: data.updatedAt,
      trend: normalizeTrend(data.carbonIntensity),
      renewablePercentage: data.renewablePercentage ?? 48,
      nonRenewablePercentage:
        data.nonRenewablePercentage ?? (typeof data.renewablePercentage === 'number' ? 100 - data.renewablePercentage : 52),
      alerts: data.carbonIntensity > 400 ? ['High carbon hours in effect. Shift flexible load.'] : [],
      disclaimer: data._disclaimer,
    };

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(responsePayload),
    };
  } catch (error) {
    console.error('Electricity Maps API error:', error.message);
    const status = error.response?.status || 500;
    return {
      statusCode: status,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        message: 'Unable to fetch live carbon metrics from Electricity Maps.',
        details: error.response?.data || error.message,
      }),
    };
  }
};








