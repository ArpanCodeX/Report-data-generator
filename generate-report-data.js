const fetch = require("node-fetch");

// ============== CONFIGURATION ==============
// Modify these values according to your needs
const CONFIG = {
  // API endpoint to upload data
  API_URL: "http://localhost:8000/api/report-data",
  
  // Date range for generating random data
  START_DATE: "2020-01-01",
  END_DATE: "2025-12-31",
  
  // Number of random days to generate
  TOTAL_DAYS: 100,
  
  // Random count range per day
  MIN_COUNT: 1,
  MAX_COUNT: 10
};
// ============================================

// Function to generate random report data
function generateRandomDaysData(startDate, endDate, totalDays, minCount, maxCount) {
  const data = [];
  const usedDates = new Set();

  const start = new Date(startDate);
  const end = new Date(endDate);

  const rangeInMs = end.getTime() - start.getTime();

  while (data.length < totalDays) {
    const randomOffset = Math.floor(Math.random() * rangeInMs);
    const randomDate = new Date(start.getTime() + randomOffset);

    const formattedDate = randomDate.toISOString().split("T")[0];

    if (usedDates.has(formattedDate)) continue;
    usedDates.add(formattedDate);

    const count = Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount;

    data.push({ date: formattedDate, count });
  }

  return data.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Upload to backend
async function upload(entries) {
  for (const entry of entries) {
    try {
      await fetch(CONFIG.API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      });
      console.log("✓ Added:", entry);
    } catch (err) {
      console.log("✗ Error:", err.message);
    }
  }

  console.log("\n🎉 All random report entries uploaded!");
}

// RUN SCRIPT
const data = generateRandomDaysData(
  CONFIG.START_DATE,
  CONFIG.END_DATE,
  CONFIG.TOTAL_DAYS,
  CONFIG.MIN_COUNT,
  CONFIG.MAX_COUNT
);
upload(data);
