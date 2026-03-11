// fresh-test.js
const { MongoClient } = require('mongodb');

// Your connection string - replace with EXACTLY what's in your .env
const uri = "mongodb+srv://adventurego-user:AdventureGo2026@cluster0.sqh0p74.mongodb.net/?retryWrites=true&w=majority";

console.log('Testing connection to MongoDB Atlas...');
console.log('Connection string (password hidden):', uri.replace(/:[^:]*@/, ':****@'));

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log('✅ Successfully connected to MongoDB Atlas!');
    
    // Try to list databases
    const databases = await client.db().admin().listDatabases();
    console.log('Available databases:', databases.databases.map(db => db.name));
    
    await client.close();
  } catch (err) {
    console.error('❌ Connection failed:');
    console.error('Error name:', err.name);
    console.error('Error message:', err.message);
    if (err.errorResponse) {
      console.error('Error response:', err.errorResponse);
    }
  }
}

run();