const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors'); // Import the CORS package
const sqlite3 = require('sqlite3').verbose();
const routes = require('./routes');  // Import routes from the "routes" folder
const characterRoutes = require('./routes/characters');

dotenv.config(); // Load environment variables

const app = express();
const port = process.env.PORT || 5000;

// Enable CORS for all routes
app.use(cors({
  origin: 'http://localhost:5173', // Allow only the frontend origin
}));

// Middleware
app.use(express.json()); // To parse JSON bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from "public" folder

// Create a SQLite database file
const db = new sqlite3.Database('./characters.db', (err) => {
  if (err) {
    console.error("Error opening database:", err);
  } else {
    console.log("Database connected.");
  }
});

// Create table if it doesn't exist
db.run(`CREATE TABLE IF NOT EXISTS characters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  power INTEGER NOT NULL
)`);

// Routes
app.use('/api', routes); // Use the routes defined in "routes/index.js"
app.use('/api', characterRoutes);

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
