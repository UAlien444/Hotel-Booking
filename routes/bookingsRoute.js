import protector from "../middlewares/protector";

import {
  addBooking,
  checkAvailability,
  getHotelBookings,
  getUserBookings,
} from "../controllers/bookingController";

import express from "express";

const bookingsRoute = new express.Router();

router.route("/").post(protector, addBooking);

router.route("/check").post(checkAvailability);

router.route("/user").get(protector, getUserBookings);

router.route("/hotel").get(protector, getHotelBookings);

export default bookingsRoute;
