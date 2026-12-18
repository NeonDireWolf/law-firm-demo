// Load SQLite package
const Database = require('better-sqlite3');

// Open the database file
const db = new Database('requests.db');

// Create the table
db.exec(`
    CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`);

// Share the database 
module.exports = db;