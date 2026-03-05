import mongoose from "mongoose";

const DBConnection = async () => {
  try {

    const conn = await mongoose.connect(process.env.MONGO_URL);

    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);

  } catch (error) {

    console.error("MongoDB Connection Error:", error.message);

    process.exit(1); 
  }
};

export default DBConnection;