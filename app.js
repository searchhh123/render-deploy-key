const express = require('express');
const app = express();
const port = 3000;

// --- Your Token Data ---
// Both supplies are set to 1 Billion (1,000,000,000)
const TOTAL_SUPPLY = 1000000000; 
const CIRCULATING_SUPPLY = 1000000000; // CHANGED TO MATCH TOTAL SUPPLY

// 1. Endpoint for Total Supply
app.get('/total-supply', (req, res) => {
    res.json({ 
        total_supply: TOTAL_SUPPLY 
    });
});

// 2. Endpoint for Circulating Supply
app.get('/circulating-supply', (req, res) => {
    res.json({ 
        circulating_supply: CIRCULATING_SUPPLY 
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Supply API is running on http://localhost:${port}`);
});