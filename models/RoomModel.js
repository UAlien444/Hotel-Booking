import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    hotel: {
      ref: "Hotel",
      type: mongoose.Types.ObjectId,
    },
    roomType: {
      type: String,
      enum: ["SB", "DB", "FS", "LR"],
    },
    perNight: {
      type: Number,
      required: [true, "Price Per Night Required . . . "],
    },
    specs: [
      {
        type: String,
        required: true,
      },
    ],
    images: [
      {
        type: String,
        required: true,
      },
    ],
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const roomModel = mongoose.model("Room", roomSchema);

export default roomModel;
