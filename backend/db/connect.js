const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

let db;

const initDb = async (callback) => {
  if (db) return callback(null, db);

  try {
    const client = await MongoClient.connect(uri);
    db = client.db(dbName);
    console.log('MongoDB connected');
    callback(null, db);
  } catch (err) {
    callback(err);
  }
};

const getDb = () => {
  if (!db) throw Error('DB not initialized');
  return db;
};

module.exports = { initDb, getDb };

