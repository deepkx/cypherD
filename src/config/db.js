const mongoose = require('mongoose');
const { mongoUri } = require('./index');

let isConnected = false;

async function connectDB() {
  if (!mongoUri) {
    throw new Error('MONGO_URI is not set. Add it to your .env');
  }
  if (isConnected) return mongoose.connection;

  // Recommended mongoose options
  await mongoose.connect(mongoUri, {
    // Mongoose 8 uses modern defaults; options kept for clarity
    maxPoolSize: 10
  });
  isConnected = true;
  mongoose.connection.on('error', (err) => {
    console.error('[MongoDB] connection error:', err);
  });
  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    console.warn('[MongoDB] disconnected');
  });
  console.log('[MongoDB] connected');
  return mongoose.connection;
}

module.exports = { connectDB };




// 21pw05_db_user
// qua12rZ7JYxbVwlY




// const { MongoClient, ServerApiVersion } = require('mongodb');
// const uri = "mongodb+srv://21pw05_db_user:<db_password>@data.qkbcleh.mongodb.net/?retryWrites=true&w=majority&appName=data";

// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);
