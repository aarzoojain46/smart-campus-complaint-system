const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });
const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 5000;

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing. Add it to backend/.env');

  await connectDB();
  console.log('MongoDB connected');

  app.listen(PORT, (error) => {
    if (error) {
      console.error(`Could not start the server on port ${PORT}: ${error.message}`);
      process.exit(1);
    }
    console.log(`Backend running at http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error(`Server failed to start: ${error.message}`);
  console.error('Check that MongoDB is running and MONGO_URI in backend/.env is correct.');
  process.exit(1);
});
