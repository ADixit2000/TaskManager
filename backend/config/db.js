import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose
      .connect(
        "mongodb+srv://ankitdixit2701:ankitdixit2701@cluster0.zpo5bii.mongodb.net/TaskManager"
      )
      .then(() => console.log("MongoDB connected"));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};
