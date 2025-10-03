const db = require('./config/db.js');

// Test database connection and table structure
console.log('Testing database connection...');

// Check if donations table exists and show its structure
db.query("DESCRIBE donations", (err, results) => {
  if (err) {
    console.error('Error describing donations table:', err.message);
    console.log('The donations table might not exist. Creating it...');
    
    // Create donations table if it doesn't exist
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS donations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    db.query(createTableSQL, (err, result) => {
      if (err) {
        console.error('Error creating donations table:', err.message);
      } else {
        console.log('Donations table created successfully!');
      }
      
      // Show table structure
      db.query("DESCRIBE donations", (err, results) => {
        if (err) {
          console.error('Error describing donations table:', err.message);
        } else {
          console.log('Donations table structure:');
          console.table(results);
        }
        
        // Show existing data
        db.query("SELECT * FROM donations", (err, results) => {
          if (err) {
            console.error('Error fetching donations:', err.message);
          } else {
            console.log('Existing donations:');
            console.log('Count:', results.length);
            console.table(results);
          }
          
          db.end();
        });
      });
    });
  } else {
    console.log('Donations table structure:');
    console.table(results);
    
    // Show existing data
    db.query("SELECT * FROM donations", (err, results) => {
      if (err) {
        console.error('Error fetching donations:', err.message);
      } else {
        console.log('Existing donations:');
        console.log('Count:', results.length);
        console.table(results);
      }
      
      db.end();
    });
  }
});
