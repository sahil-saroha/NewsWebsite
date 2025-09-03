import mongoose from "mongoose";

const MONGO_URI = "mongodb://127.0.0.1:27017/fakeNewsDB";  // apna DB naam rakh sakte ho

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

export default connectDB;
