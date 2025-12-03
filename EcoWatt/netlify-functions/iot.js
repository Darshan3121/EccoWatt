exports.handler = async (event, context) => {
  const energyConsumption = [10, 12, 14, 13, 11, 15];
  const totalUsage = energyConsumption.reduce((acc, value) => acc + value, 0) / energyConsumption.length;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify({
      energyConsumption,
      totalUsage: Number(totalUsage.toFixed(1)),
      peakPeriod: '14:00 - 16:00',
      baseline: 9.5,
    }),
  };
};








