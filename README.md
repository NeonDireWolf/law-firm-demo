# Law Firm Demo
 
A concept website for a small law firm, built with Node and Express. The firm, attorney and phone number are made up. This is a portfolio project, not a real business or client work.
 
![Home page](screenshots/home.png)
 
## What it does
 
- Five pages: Home, Criminal Defense, General Practice, About and Contact
- Firm name, phone number and practice areas live in one file (`config.js`), so the whole site can be re-branded by editing it
- The practice area list on the home page is built by looping over that config
- A contact form that checks for missing fields, then saves each request to a SQLite database
- A password-protected admin page (`/admin`) that lists the requests, newest first
 
## Built with
 
- Node.js and Express for the server and routing
- EJS for page templates, with shared partials for the header, nav and footer
- SQLite through `better-sqlite3` for storage
- `dotenv` to keep the admin login out of the code
- Plain CSS with variables for the colors
 
## Run it locally
 
1. Clone the repo and move into it:
 
   ```bash
   git clone https://github.com/neondirewolf/law-firm-demo.git
   cd law-firm-demo
   ```
 
2. Install the packages:
 
   ```bash
   npm install
   ```
 
3. Create your own `.env` file from the example, then set your own admin username and password:
 
   ```bash
   cp .env.example .env
   ```
 
4. Start the server:
 
   ```bash
   npm start
   ```
 
5. Open `http://localhost:3000`. The admin page is at `http://localhost:3000/admin`.
 
The database file (`requests.db`) is created the first time the server runs.
 
## How the contact form works
 
1. The browser sends the form to `POST /contact`.
2. The server checks that the name, phone and email are not empty.
3. The values are saved with parameterized queries (`?` placeholders), which keeps form input from being run as SQL.
4. The visitor gets a confirmation message.
 
## Limitations
 
- The admin page uses HTTP Basic Auth, which is only safe over HTTPS.
- Some free hosts reset local files on restart, which would erase the SQLite data.
- Request times are stored in UTC.
- The site has no email notifications yet.
 
## Using it for a real firm
 
Replace the details in `config.js`, review all wording with the attorney, and move the database to storage that persists.