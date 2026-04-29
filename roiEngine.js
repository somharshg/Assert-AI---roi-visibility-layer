const costMap = {
  'Helmet Violation': 5000,
  'Defect Detected': 12000,
  'Idle Worker': 1800,
  'Zone Intrusion': 8000,
  'Missing Gloves': 3500,
  'Equipment Idle': 2200,
};

function calculateROI(event) {
  const cost = costMap[event.type] || 0;
  return {
    ...event,
    cost,
    costFormatted: `Rs ${cost.toLocaleString('en-IN')}`,
  };
}

module.exports = { calculateROI };