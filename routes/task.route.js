import { allTask, addTask, updateTask, deleteTask, getTask } from "../controllers/task.controller.js";
import verifyingUser from "../middlewares/userAuth.middleware.js";
import isOwner from "../middlewares/deletePermission.middleware.js"
import express from "express";
const route = express.Router();

route.get('/tasks/allTasks', verifyingUser, allTask);
route.get("/tasks/getTask/:taskId",  verifyingUser,  getTask);
route.post('/tasks/addTask', verifyingUser, addTask);
route.put("/tasks/updateTask/:taskId", verifyingUser, isOwner, updateTask);
route.delete('/tasks/deleteTask/:taskId', verifyingUser, isOwner, deleteTask);

export default route;