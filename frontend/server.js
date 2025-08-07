const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// Determine the backend API URL from an environment variable.
// Default to a local URL if the variable is not set.
const API_URL = process.env.API_URL || 'http://127.0.0.1:5000';

app.get('/', async (req, res) => {
    try {
        // Request data from the Flask backend API
        const response = await axios.get(`${API_URL}/api/data`);
        const backendMessage = response.data.message;

        // Send an HTML response to the browser
        res.send(`
            <h1>Welcome to the Express Frontend!</h1>
            <p>I successfully connected to the backend.</p>
            <p><b>Backend says:</b> "${backendMessage}"</p>
        `);
    } catch (error) {
        console.error('Error connecting to backend:', error.message);
        res.status(500).send(`
            <h1>Oops! Something went wrong.</h1>
            <p>Could not connect to the backend at ${API_URL}.</p>
            <p><b>Error:</b> ${error.message}</p>
        `);
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Frontend server listening at http://0.0.0.0:${port}`);
    console.log(`Attempting to connect to backend at: ${API_URL}`);
});