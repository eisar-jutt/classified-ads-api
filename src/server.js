require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

connectDB()
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
  .catch((err) => { console.error(err.message); process.exit(1); });
