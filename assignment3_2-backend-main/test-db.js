require("dotenv").config();
const mysql = require("mysql2");

console.log('Testing database connection...');
console.log('Environment variables:');
console.log('DB_HOST:', process.env.DB_HOST || 'localhost (default)');
console.log('DB_USER:', process.env.DB_USER || 'root (default)');
console.log('DB_NAME:', process.env.DB_NAME || 'mydb (default)');
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '***set***' : 'root (default)');

const config = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "mydb"
};

console.log('\nAttempting to connect to database...');

const connection = mysql.createConnection(config);

connection.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    console.error('Error code:', err.code);
    process.exit(1);
  }
  
  console.log('✅ Database connected successfully!');
  console.log('Server:', connection.config.host);
  console.log('Database:', connection.config.database);
  
  // Test a simple query
  connection.query('SELECT 1 as test', (err, results) => {
    if (err) {
      console.error('❌ Query test failed:', err.message);
    } else {
      console.log('✅ Query test successful:', results);
    }
    
    connection.end();
    console.log('Database connection closed.');
  });
}); 