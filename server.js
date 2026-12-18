require('dotenv').config();

// Load Express and create the app
const express = require('express');
const config = require('./config');
const app = express();
const db = require('./db');

// Use EJS as the template engine
app.set('view engine', 'ejs');

// Let the browser load files from public
app.use(express.static('public'));

// Let Express read form data and put it into req.body
app.use(express.urlencoded({extended: true}));

// Make the firm info available to all templates as 'firm'
app.locals.firm = config;

// Require a username and password for admin
function requireLogin(req, res, next) {
    // Send login in this header
    const header = req.headers.authorization || '';
    const encoded = header.split(' ')[1] || '';

    // Unscramble into "username:password" then split on colon
    const decoded = Buffer.from(encoded, 'base64').toString();
    const [user, password] = decoded.split(':');

    // Compare to .env
    if (user === process.env.ADMIN_USER && password === process.env.ADMIN_PASSWORD) {
        return next(); // continue if correct
    }

    res.set('WWW-Authenticate', 'Basic');
    res.status(401).send('Login required');
}; 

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

// GET - Admin page
app.get('/admin', requireLogin, (req, res) => {
    const rows = db.prepare("SELECT * FROM requests ORDER BY created_at DESC").all();
    res.render('admin', {requests: rows});
});

// POST - Receive contact form submission
app.post('/contact', (req, res) => {
    if (!req.body.name || !req.body.phone || !req.body.email) {
        return res.send("Please fill out the missing fields.")
    }
    db.prepare("INSERT INTO requests (name, phone, email) VALUES (?, ?, ?)").run(req.body.name, req.body.phone, req.body.email);
    res.send("Thanks, we got your request. We will reach out to you shortly.");
});


const PORT = process.env.PORT || 3000;
// Print once server is up
app.listen(PORT, function(){
    console.log(`Server running at http://localhost:${PORT}`);
});