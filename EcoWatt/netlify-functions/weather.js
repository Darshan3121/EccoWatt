const axios = require('axios');

const OPENWEATHER_BASE_URL =
  process.env.OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/3.0/onecall';
const OPENWEATHER_LEGACY_URL = 'https://api.openweathermap.org/data/2.5/weather';
const OPENWEATHER_LAT = process.env.OPENWEATHER_LAT || '19.0760';
const OPENWEATHER_LON = process.env.OPENWEATHER_LON || '72.8777';
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

const deriveSunlightLevel = (source, value) => {
  if (source === 'uvi') {
    if (value >= 7) return 'High';
    if (value >= 4) return 'Moderate';
    if (value > 0) return 'Low';
    return 'Unknown';
  }
  if (source === 'clouds') {
    if (value < 30) return 'High';
    if (value < 70) return 'Moderate';
    return 'Low';
  }
  return 'Unknown';
};

const shouldFallbackToLegacy = (error) => {
  if (!error.response) return false;
  const { status, data } = error.response;
  const message = typeof data?.message === 'string' ? data.message : '';
  return status === 401 && message.includes('One Call 3.0');
};

const fetchWeatherData = async () => {
  try {
    const { data } = await axios.get(OPENWEATHER_BASE_URL, {
      params: {
        lat: OPENWEATHER_LAT,
        lon: OPENWEATHER_LON,
        exclude: 'minutely,alerts',
        units: 'metric',
        appid: OPENWEATHER_API_KEY,
      },
      timeout: 5000,
    });
    return { data, source: 'onecall' };
  } catch (error) {
    if (!shouldFallbackToLegacy(error)) {
      throw error;
    }
    const { data } = await axios.get(OPENWEATHER_LEGACY_URL, {
      params: {
        lat: OPENWEATHER_LAT,
        lon: OPENWEATHER_LON,
        units: 'metric',
        appid: OPENWEATHER_API_KEY,
      },
      timeout: 5000,
    });
    return { data, source: 'legacy' };
  }
};

exports.handler = async (event, context) => {
  if (!OPENWEATHER_API_KEY) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ message: 'OPENWEATHER_API_KEY missing. Set it in Netlify environment variables.' }),
    };
  }

  try {
    const { data, source } = await fetchWeatherData();

    const current =
      source === 'onecall'
        ? data.current || {}
        : {
            temp: data.main?.temp,
            wind_speed: data.wind?.speed,
            clouds: data.clouds?.all,
            weather: data.weather,
            humidity: data.main?.humidity,
            dew_point: data.main?.dew_point,
          };

    const sunlight =
      source === 'onecall'
        ? deriveSunlightLevel('uvi', current.uvi ?? 0)
        : deriveSunlightLevel('clouds', current.clouds ?? 0);

    const snapshot = {
      temperature: current.temp != null ? Math.round(current.temp) : null,
      sunlight,
      cloudCover: current.clouds ?? null,
      windSpeed: current.wind_speed != null ? Math.round(current.wind_speed) : null,
      condition: current.weather?.[0]?.description || 'No condition data',
      humidity: current.humidity ?? null,
      dewPoint: current.dew_point ?? null,
      source,
    };

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(snapshot),
    };
  } catch (error) {
    console.error('OpenWeather API error:', error.message);
    const status = error.response?.status || 500;
    return {
      statusCode: status,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        message: 'Unable to fetch weather snapshot from OpenWeather.',
        details: error.response?.data || error.message,
      }),
    };
  }
};








