const mongoose = require('mongoose');

class Mongo {
  async connectMongoDB() {
    const url = process.env.MONGOURL;
    
    if (!url) {
      throw new Error('MongoDB connection URL is not defined');
    }

    try {
      // No options needed for Mongoose 9+
      await mongoose.connect(url);
      console.log("mongoDB: Connected Successfully!");
    } catch (error) {
      console.log("mongoDB: Failed To Connect!");
      console.log(error);
      throw error;
    }
  }
}

module.exports = new Mongo();