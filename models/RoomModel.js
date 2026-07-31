import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({});

const roomModel = mongoose.Model("Room", roomSchema);

export default roomModel;
