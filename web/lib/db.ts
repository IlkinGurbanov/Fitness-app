import mongoose from 'mongoose';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalWithCache = globalThis as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

const cache: MongooseCache = (globalWithCache.mongooseCache ??= {
  conn: null,
  promise: null,
});

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI tanımlı değil (web/.env.local)');
  }
  return uri;
}

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) {
    return cache.conn;
  }
  cache.promise ??= mongoose.connect(getMongoUri(), { bufferCommands: false });
  cache.conn = await cache.promise;
  return cache.conn;
}