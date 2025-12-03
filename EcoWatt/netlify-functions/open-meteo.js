const axios = require('axios');

const OPEN_METEO_BASE_URL = process.env.OPEN_METEO_BASE_URL || 'https://api.open-meteo.com/v1/forecast';
const OPEN_METEO_LAT = process.env.OPEN_METEO_LAT || '19.0760';
const OPEN_METEO_LON = process.env.OPEN_METEO_LON || '72.8777';

exports.handler = async (event, context) => {
  try {
    const { data } = await axios.get(OPEN_METEO_BASE_URL, {
      params: {
        latitude: OPEN_METEO_LAT,
        longitude: OPEN_METEO_LON,
        current_weather: true,
        hourly: 'temperature_2m,wind_speed_10m,shortwave_radiation',
        timezone: 'auto',
      },
      timeout: 5000,
    });

    const currentWeather = data.current_weather || {};
    const hourly = data.hourly || {};
    const solarRadiation = hourly.shortwave_radiation?.[0] ?? null;

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        temperature: currentWeather.temperature ?? null,
        windSpeed: currentWeather.windspeed ?? null,
        solarRadiation,
        weatherCode: currentWeather.weathercode ?? null,
        time: currentWeather.time,
        source: 'open-meteo',
      }),
    };
  } catch (error) {
    console.error('Open-Meteo API error:', error.message);
    const status = error.response?.status || 500;
    return {
      statusCode: status,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        message: 'Unable to fetch Open-Meteo data.',
        details: error.response?.data || error.message,
      }),
    };
  }
};








