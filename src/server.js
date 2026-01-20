require('dotenv').config();

const app = require('./app');
const { PORT } = require('./config');
const pool = require('./config/db');

// async function startServer() {
//   try {
//     // Check DB connection
//     const connection = await pool.getConnection();
//     console.log('MySQL connected successfully');
//     connection.release();

//     // Start server ONLY if DB is connected
//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });

//   } catch (error) {
//     console.error('Failed to connect to MySQL:', error.message);
//     process.exit(1); // Crash app if DB fails
//   }
// }



// startServer();

app.listen(PORT, () => {
    console.log(`Server running on PORT : ${PORT}`);
})
