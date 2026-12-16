// Load Express and create the app
const express = require('express');
const config = require('./config');
const app = express();

// Use EJS as the template engine
app.set('view engine', 'ejs');

// Let the browser load files from public
app.use(express.static('public'));

// Make the firm info available to all templates as 'firm'
app.locals.firm = config;

// GET - Home page
app.get('/', (req, res) => {
    res.render('home');
});

// GET - Criminal Defense page
app.get('/criminal-defense', (req, res) => {
    res.render('criminal-defense');
});

// GET - General Practice page
app.get('/general-practice', (req, res) => {
    res.render('general-practice');
});

// GET - About page
app.get('/about', (req, res) => {
    res.render('about');
});

// GET - Contact page
app.get('/contact', (req, res) => {
    res.render('contact');
});

// Print once server is up
app.listen(3000, function(){
    console.log("Server running at http://localhost:3000");
});