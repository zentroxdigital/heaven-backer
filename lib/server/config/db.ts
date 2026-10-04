import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

const globalForMongoose = globalThis as unknown as {
  mongoosePromise: Promise<typeof mongoose> | undefined;
};

export async function connectDB(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error("Missing required environment variable: MONGODB_URI");
  }

  if (mongoose.connection.readyState >= 1) {
    return mongoose;
  }

  if (!globalForMongoose.mongoosePromise) {
    globalForMongoose.mongoosePromise = mongoose.connect(MONGODB_URI);
  }

  return globalForMongoose.mongoosePromise;
}

export async function disconnectDB(): Promise<void> {
  await mongoose.disconnect();
  globalForMongoose.mongoosePromise = undefined;
  console.log("[mongodb] disconnected");
}

export { mongoose };
