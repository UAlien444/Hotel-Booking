import protector, { allowedTo } from "../middlewares/protector";

import {
  getRoom,
  addRoom,
  toggleAvailability,
} from "../controllers/roomController";

import express from "express";
import upload from "../middlewares/uploader";

const roomRouter = new express.Router();

router
  .route("/")
  .post(protector, allowedTo("owner"), upload.array("images", 4), addRoom);
router
  .route("/:id")
  .get(getRoom)

  .put(protector, allowedTo("owner"), toggleAvailability);

router.route("/:id/owner").get(getRoomOwner);

export default roomRouter;
