
const express = require('express');
const {request, Request, Response} = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const { connectDB, sql } = require('./database.js'); // Import the connectDB function
// Initialize the Express app
const app = express();

const path = require('path');

// Load environment variables
dotenv.config();

// Connect to SQL Server
connectDB();
// Middleware to parse JSON requests
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, '..', 'public')));

// A simple GET endpoint
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname,'..', 'public', 'recipe.HTML'));
});

app.post('/contact', async (req, res) => {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        res.status(400).json({ error: 'All fields are required.' });
    }

    // Save the contact form data into SQL Server
    try {
        const pool = await connectDB();

        // Insert form data into the 'Contacts' table
        await pool.request()
            .input('name', sql.NVarChar, name)
            .input('email', sql.NVarChar, email)
            .input('message', sql.NVarChar, message)
            .query('INSERT INTO ContactUs (name, email, message) VALUES (@name, @email, @message)');

        res.json({ message: 'Message received and saved successfully.' });
    } catch (error) {
        console.error('Error saving contact data:', error);
        res.status(500).json({ error: 'Error saving data.' });
    }
});

// Define the port
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});