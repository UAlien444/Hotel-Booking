import protector from "../middlewares/protector.js";

import {
  addBooking,
  checkAvailability,
  getHotelBookings,
  getUserBookings,
} from "../controllers/bookingController.js";

import express from "express";

const router = new express.Router();

router.route("/").post(protector, addBooking);

router.route("/check").post(checkAvailability);

router.route("/user").get(protector, getUserBookings);

router.route("/hotel").get(protector, getHotelBookings);

export default router;
