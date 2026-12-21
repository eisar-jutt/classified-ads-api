require('dotenv').config();
const app = require('../src/app');
const connectDB = require('../src/config/db');

let dbPromise = null;

module.exports = async (req, res) => {
  try {
    if (!dbPromise) {
      dbPromise = connectDB();
    }
    await dbPromise;
    return app(req, res);
  } catch (err) {
    dbPromise = null;
    console.error('DB connection error:', err.message);
    return res.status(500).json({ message: 'Database connection failed' });
  }
};
