import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.DB_URI + "/quick-stay");
    console.log("Connected To DB : ", con.connection.host);
  } catch (err) {
    console.log("Error With Coonecting To DB   : \n " + err);
    process.exit();
  }
};

export default connectDB;
