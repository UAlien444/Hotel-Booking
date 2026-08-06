import mongoose from "mongoose";

const bookingschema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    room: {
      type: mongoose.Types.ObjectId,
      ref: "Room",
      required: true,
    },
    hotel: {
      type: mongoose.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },
    checkInDate: {
      type: Date,
      required: true,
    },
    checkOutDate: {
      type: Date,
      required: true,
    },
    guests: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "cenceled", "paid"],
      default: "pending",
    },
    payementMethod: {
      type: String,
      default: "On-Hotel",
    },
    total: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const bookingModel = mongoose.model("Booking", bookingschema);

export default bookingModel;

// {
//     _id: "67f76839994a731e97d3b8ce",
//     user: userDummyData,
//     room: roomsDummyData[1],
//     hotel: hotelDummyData,
//     checkInDate: "2025-04-30T00:00:00.000Z",
//     checkOutDate: "2025-05-01T00:00:00.000Z",
//     totalPrice: 299,
//     guests: 1,
//     status: "pending",
//     paymentMethod: "Stripe",
//     isPaid: true,
//     createdAt: "2025-04-10T06:42:01.529Z",
//     updatedAt: "2025-04-10T06:43:54.520Z",
//     __v: 0,
//   },
