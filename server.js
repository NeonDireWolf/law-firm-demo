// Load Express and create the app
const express = require('express');
const app = express();

// GET - Home page
app.get('/', (req, res) => {
    res.send("John Doe Law");
});

// GET - Criminal Defense page
app.get('/criminal-defense', (req, res) => {
    res.send("Criminal Defense");
});

// Print once server is up
app.listen(3000, function(){
    console.log("Server running at http://localhost:3000");
});