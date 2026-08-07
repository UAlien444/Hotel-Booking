import Hotel from "../models/HotelModel.js";
import Room from "../models/RoomModel.js";
import User from "../models/UserModel.js";

import { v2 as cloudinary } from "cloudinary";

import fs from "fs";

// DESC     Find Room By Id
// PATH     GET    /api/room/:id
// ACCESS   Public

export const getRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      throw new Error("No Room With This ID . . .");
    }
    res.status(200).json({ data: room });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// DESC     Add Room
// PATH     POST    /api/room
// ACCESS   Public

export const addRoom = async (req, res) => {
  try {
    const paths = [];

    const { hotel, roomType, perNight, specs } = req.body;

    // Upload Images To Cloudinary

    const files = req.files.map(async (f) => {
      const res = await cloudinary.uploader.upload(f.path, {
        resource_type: "auto",
      });

      paths.push(f.path);

      return res;
    });

    const pics = await Promise.all(files);

    console.log("RES : ", pics);

    const room = await Room.create({
      hotel: hotel,
      roomType: roomType,
      perNight: +perNight,
      specs: JSON.parse(specs),
      images: pics,
    });
    if (!room) {
      throw new Error(" Error With Adding Room  . . . ");
    }

    paths.map((p) => fs.unlinkSync(p));

    res.status(200).json({
      data: room,
      success: true,
      message: "Room Added Successfully",
    });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

// DESC     Toggle Room Availability
// PATH     PUT    /api/room/:id
// ACCESS   Public

export const toggleAvailability = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      throw new Error("No Room With This ID . . .");
    }

    // Check Ownership

    if (room.owner !== req.user._id) {
      return res
        .status(403)
        .json({ message: "You  don't Own This Room . . ." });
    }

    // Update Availability &  Save

    room.available = !room.available;

    await room.save();

    res.status(200).json({
      data: room,
      message: "Room Availability Status Updated Successfully . . . ",
    });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// DESC     Get Room Owner Info
// PATH     GET    /api/room/:id/owner
// ACCESS   Public

export const getRoomOwner = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate({ path: owner });
    if (!room) {
      throw new Error("No Room With This ID . . .");
    }
    // const owner = await User.findById(room.owner);
    // if (!owner) {
    //   throw new Error(" This Room Has No Owner :) ");
    // }
    res.status(200).json({ data: room.owner });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// DESC     Get All Rooms
// PATH     GET    /api/room/:id
// ACCESS   Public

export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ available: true });

    res.status(200).json({ data: rooms });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// DESC     Get Owner  Rooms
// PATH     GET    /api/room/:id
// ACCESS   Public

export const getOwnerRooms = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.auth.userId);

    if (!hotel) {
      throw new Error("You Have No Hotel . . .");
    }

    const rooms = await Room.find({ hotel: hotel._id });

    res.status(200).json({ data: rooms });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
