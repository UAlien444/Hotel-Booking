import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    username: {
      type: String,

      trim: true,
    },
    phone: Number,
    email: String,
    role: {
      type: String,
      default: "user",
      enum: ["user", "owner"],
    },
    profileImage: String,
    recentSearched: [
      {
        type: String,
        required: true,
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
