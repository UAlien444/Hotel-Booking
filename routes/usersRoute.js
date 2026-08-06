import protector from "../middlewares/protector";

import { getUser, updateRecentSearched } from "../controllers/userController";

import express from "express";

const userRouter = new express.Router();

router.route("/").get(protector, getUser).put(protector, updateRecentSearched);

export default userRouter;
