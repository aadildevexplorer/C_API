const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connect", conn.connection.name);
  } catch {
    console.log("DB Failed", conn.connection.error);
  }
};

module.exports = connectDB;
