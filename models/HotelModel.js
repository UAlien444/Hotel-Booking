import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Hotel Name Required . . ."],
      minlen: [2, "Too Short  Hotel Name . . . "],
      maxlen: [20, "Too Long Hotel Name . . ."],
    },
    address: {
      type: String,
      required: [true, "Hotel Address  Required . . . "],
    },
    phone: {
      type: String,
      required: [true, "Hotel Phone  Number Required . . ."],
    },
    owner: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    city: String,
  },
  { timestamps: true }
);

const hotelModel = mongoose.model("Hotel", hotelSchema);

export default hotelModel;
