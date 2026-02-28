import mongoose from "mongoose";
import { MongoMemoryReplSet } from "mongodb-memory-server";

let mongoServer: MongoMemoryReplSet;

export const connectDB = async () => {
  try {
    if (process.env.NODE_ENV === "development") {
      mongoServer = await MongoMemoryReplSet.create({
        replSet: { name: "rs0", storageEngine: "wiredTiger", count: 1 },
      });
      const mongoUri = mongoServer.getUri();
      await mongoose.connect(mongoUri);
      console.log(`[Dev] MongoDB ReplSet In-Memory Server connected at ${mongoUri}`);
    } else {
      const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/cryptodash";
      await mongoose.connect(mongoUri);
      console.log(`[Prod] MongoDB connected to ${mongoUri}`);
    }
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  if (mongoServer) {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongoServer.stop();
  } else {
    await mongoose.connection.close();
  }
};
