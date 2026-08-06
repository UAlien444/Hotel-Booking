import protector from "../middlewares/protector";

import { getHotel, addHotel } from "../controllers/hotelController";

import express from "express";

const hotelRouter = new express.Router();

router.route("/").get(getHotel).post(protector, addHotel);

export default hotelRouter;
