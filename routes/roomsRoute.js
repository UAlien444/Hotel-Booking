import protector, { allowedTo } from "../middlewares/protector.js";

import {
  getRoom,
  addRoom,
  toggleAvailability,
  getRoomOwner ,
  getRooms
} from "../controllers/roomController.js";

import express from "express";
import upload from "../middlewares/uploader.js";

const router  = new express.Router();

router
  .route("/")
  .post(protector, allowedTo("owner"), upload.array("images", 4), addRoom).get(getRooms);
router
  .route("/:id")
  .get(getRoom)

  .put(protector, allowedTo("owner"), toggleAvailability);

router.route("/:id/owner").get(getRoomOwner);

export default  router ;
