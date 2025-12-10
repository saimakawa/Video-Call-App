import mongoose from "mongoose";
const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_CONNECTION),
      console.log("Connected to DataBase");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};
export default dbConnect;
