// Load Express and create the app
const express = require('express');
const app = express();

// Use EJS as the template engine
app.set('view engine', 'ejs');

// GET - Home page
app.get('/', (req, res) => {
    res.render('home');
});

// GET - Criminal Defense page
app.get('/criminal-defense', (req, res) => {
    res.render('criminal-defense');
});

// Print once server is up
app.listen(3000, function(){
    console.log("Server running at http://localhost:3000");
});