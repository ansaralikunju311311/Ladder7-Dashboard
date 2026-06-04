const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;
    if (uri) {
      // Find the database name segment in the mongodb connection string
      // e.g. mongodb+srv://<user>:<password>@<host>/<database>?<options>
      const match = uri.match(/(mongodb(?:\+srv)?:\/\/[^\/]+\/)([^\?]+)/);
      if (match && match[2].toLowerCase() === 'ladder7') {
        uri = uri.replace(match[0], match[1] + 'Ladder7');
      }
    }
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
