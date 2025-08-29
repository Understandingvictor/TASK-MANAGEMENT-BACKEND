import taskModel from "../models/task.model.js";
import {userModel} from "../models/users.model.js";
const isOwner = async (req, res, next) => {
  try {
    const {userId} = req?.user;
    const {taskId} = req?.params;
    if (!userId || !taskId) {
      throw new Error("user ID or task ID not found");
    }


    const user = await userModel.findById(userId);
    const foundTask = await taskModel.findById(taskId);

      if (!foundTask || !user) {
        throw new Error("you are not the owner of this task or task already deleted"); //we return error here
      }
      else if (foundTask.creator.toString() === userId.toString() || user.isAdmin === true) {
        next();
      }
     else {
      throw new Error("something went wrong");
    }
  } catch (error) {
    console.log(error.message);
    next(error);
  }
}
export default isOwner;
