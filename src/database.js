import sql from 'mssql';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Define SQL Server connection configuration
const config = {
    user: process.env.SQL_SERVER_USER,
    password: process.env.SQL_SERVER_PASSWORD,
    server: process.env.SQL_SERVER_HOST, // If using a remote server, use its IP or domain name
    database: process.env.SQL_SERVER_DATABASE,
    options: {
        encrypt: true, // For Azure SQL Database (set to false for local SQL Server)
        trustServerCertificate: true, // Change to 'false' if using a valid certificate
    },
    driver: 'msnodesqlv8',
} ;

// Function to connect to SQL Server
const connectDB = async () => {
    try {
        const pool = await sql.connect(config);
        console.log('Connected to SQL Server');
        return pool;
    } catch (error) {
        console.error('Error connecting to SQL Server:', error);
        process.exit(1); // Exit process with failure
    }
};

export { connectDB, sql };