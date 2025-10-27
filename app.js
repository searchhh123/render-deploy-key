const express = require('express');
const app = express();
const port = 3000;

// --- Your Token Data ---
const TOTAL_SUPPLY = 1000000000; 
const CIRCULATING_SUPPLY = 984188265; 

// 1. Endpoint for Total Supply
// CoinGecko URL: https://api.yourproject.com/total-supply
app.get('/total-supply', (req, res) => {
    // CoinGecko requires a simple JSON response with the supply number
    res.json({ 
        total_supply: TOTAL_SUPPLY 
    });
});

// 2. Endpoint for Circulating Supply
// CoinGecko URL: https://api.yourproject.com/circulating-supply
app.get('/circulating-supply', (req, res) => {
    // This is the most crucial endpoint for Market Cap visibility
    res.json({ 
        circulating_supply: CIRCULATING_SUPPLY 
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Supply API is running on http://localhost:${port}`);
    console.log(`Total Supply Test: http://localhost:${port}/total-supply`);
    console.log(`Circulating Supply Test: http://localhost:${port}/circulating-supply`);
});