import { MongoClient } from 'mongodb';

// Don't throw error if MONGODB_URI is not set - allow fallback to seed data
if (!process.env.MONGODB_URI) {
  console.warn('MONGODB_URI not set. Using fallback products. Add MONGODB_URI to .env.local to use database.');
}

let cached: Promise<MongoClient> | null = null;

if (process.env.MONGODB_URI) {
  const uri: string = process.env.MONGODB_URI;
  cached = (global as any)._mongoClientPromise;

  if (!cached) {
    cached = (global as any)._mongoClientPromise = new MongoClient(uri).connect();
  }
} else {
  // Return a rejected promise that will be handled gracefully
  cached = Promise.reject(new Error('MONGODB_URI not configured')) as any;
}

export default cached;

