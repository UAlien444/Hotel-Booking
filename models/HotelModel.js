import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({});

const hotelModel = mongoose.Model("Hotel", hotelSchema);

export default hotelModel;
