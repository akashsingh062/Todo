import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) throw new Error("Add MongoDB URI to .env.local");

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log(" MongoDB Connected");
    } catch (error) {
        console.log("Database not connectd.");
    }
}

export default connectDB;
