// Creates backend/.env from backend/.env.example. Never overwrites an existing file.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const examplePath = path.join(__dirname, '..', 'backend', '.env.example');
const envPath = path.join(__dirname, '..', 'backend', '.env');

if (fs.existsSync(envPath)) {
  console.log('\nbackend/.env already exists. It was left unchanged.');
} else {
  // Give every installation its own random JWT secret
  const secret = crypto.randomBytes(48).toString('hex');
  const content = fs
    .readFileSync(examplePath, 'utf8')
    .replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${secret}`);
  fs.writeFileSync(envPath, content, { flag: 'wx' });
  console.log('\nCreated backend/.env with a random JWT_SECRET.');
}

console.log(`
MongoDB configuration (set MONGO_URI in backend/.env)
  Local MongoDB : mongodb://127.0.0.1:27017/smart_campus
  MongoDB Atlas : mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/smart_campus
                  (in Atlas, also add your IP address under Network Access)

Then add demo data with:  npm run seed
and start the app with:   npm run dev
`);
