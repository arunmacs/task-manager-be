import mongoose from "mongoose";
import { dotEnvConfig } from "./dotEnvConfig";

const connectDB = async () => {
  const mongoUri = dotEnvConfig.mongoUri;
  if (!mongoUri) {
    console.error(
      "FATAL ERROR: MONGO_URI environment variable is not defined."
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected:`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${(error as Error).message}`);
    process.exit(1);
  }
};

export default connectDB;
