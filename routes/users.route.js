import express from "express";
import { createUser, getAllUsers } from "../controllers/users.controller.js";

const route = express.Router();
route.post('/createUser', createUser);
route.get("/getAllUsers", getAllUsers);

export default route;