// db.js
const mysql = require('mysql2');

// Create connection
const connection = mysql.createConnection({
  host: 'localhost',     
  user: 'root', 
  password:'',         
  database: 'vuenode'    
});

// Connect to database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.message);
    return;
  }
  console.log('Connected to MySQL database.');
});

module.exports = connection;
