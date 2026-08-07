import protector from "../middlewares/protector.js";

import { getUser, updateRecentSearched } from "../controllers/userController.js";

import express from "express";

const router = new express.Router();

router.route("/").get(protector, getUser).put(protector, updateRecentSearched);

export default router;
