import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {productData} from "../productData.js";

dotenv.config();

const MONGODB_URI = process.env.MONGO_CONNECT ;
const COLLECTION_NAME =  ['products', 'basket', 'users', 'orders'];

export let db;



export async function connect () {

  try {
    await mongoose.connect(MONGODB_URI);

    db = mongoose.connection;
    console.log('Connected to MongoDB via Mongoose');

    await checkCollectionExists();
  }
  catch (error) {
    console.error(error);
  }
}

async function checkCollectionExists() {
  const collections = await mongoose.connection.db.listCollections().toArray();
  const collectionNamesList = collections.map(c => c.name);

  for (const collection of COLLECTION_NAME) {
    if (!collectionNamesList.includes(collection)) {
      await mongoose.connection.db.createCollection(collection);
      console.log(`Collection ${collection} created`);
    } else {
      console.log(`Collection ${collection} already exists`);
    }
  }

  const productCount = await mongoose.connection.db.collection('products').countDocuments();

  if (productCount === 0) {
    await mongoose.connection.db.collection('products').insertMany(productData);
    console.log('Products inserted into the collection');
  }

}

