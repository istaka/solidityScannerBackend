require('dotenv').config();
const app = require('./app');
const mongo = require('./helpers/mongoConn');

const PORT = process.env.PORT || 3000;

mongo.connectMongoDB();

async function startServer() {
  try {
    // Connect to MongoDB first
    await mongo.connectMongoDB();
    console.log('Database connected');
    
    // Start server only after DB is connected
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1); // Exit if DB connection fails
  }
}

startServer();