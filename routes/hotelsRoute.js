import protector from "../middlewares/protector.js";

import { getHotel, addHotel } from "../controllers/hotelController.js";

import express from "express";

const  router  = new express.Router();

router.route("/").get(getHotel).post(protector, addHotel);

export default router;
