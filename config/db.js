import mongoose from "mongoose";


import dns from 'node:dns';

// إجبار Node.js على استخدام IPv4 وتعيين الـ DNS المباشر
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);



const connectDB = async () => {
	
  try {
    const con = await mongoose.connect(process.env.DB_URI);
    console.log("Connected To DB : ", con.connection.host);
  } catch (err) {
    console.log("Error With Coonecting To DB   : \n " + err);
    process.exit();
  }
};

export default connectDB;
