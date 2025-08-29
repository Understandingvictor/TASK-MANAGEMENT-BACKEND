import taskModel from "../models/task.model.js";

const allTask = async (req, res, next) => {
  const queryObject = {};
  const {filter} = req?.query;
  const { userId} = req?.user;//gotten from authentication
  // const userId = "689f5fc38799efd253e6ee0d";
  try {
    if(!userId){
        throw new Error('pls login.')
    }
    if (filter){ //this blocks checks if user is filtering completed or incompleted task
      queryObject["filter"]= filter;
      const allTask = await taskModel.find(queryObject);
      return res.json({data: allTask, message: `${allTask.length} tasks available for this request`,
      });
    }
    const allTask = await taskModel.find();
    return res.json({
      data: allTask,
      message: `${allTask.length} tasks available for this user`,
    });
  } catch (error) {
    console.log('error at all task endpoint')
    next(error);
  }
};

//endpoint for getting a particular task (the task page)
const getTask = async (req, res, next) => {
  const { userId } = req.user; //gotten from authentication
  const { taskId } = req.params;
  //const userId = "689f5fc38799efd253e6ee0d";


  try {
    if (!userId || !taskId) {
      throw new Error("pls login or add valid task Id in route");
    }
    const task = await taskModel
      .findOne({ creator: userId, _id: taskId })
      .select("taskName description dueDate category status");
    if (!task) {
            const error = new Error("task not found");
            error.status = 404;
            throw error;
    }
    return res.json({data: task, message: "fetched successfully"});
  } catch (error) {
    next(error);
  }
};


//endpoint for adding task 
const addTask = async (req, res, next) => {
  try {
    //const userId = "689f5fc38799efd253e6ee0d";
    const {userId} = req.user;
    let payload = req.body;

    //checking if duedate exists
    if (!payload.dueDate) {
      throw new Error("pls add due date");
    }
    //checking if task already exists
    if (!payload.taskName || (await taskModel.findOne({ taskName: payload.taskName }))) {
      throw new Error("pls add a name for task, or task already exists");
    }

    const dateObject = new Date(payload.dueDate);//converting date string to date ibject before saving in db
    payload['dueDate'] = dateObject;

    const savedTask = await (new taskModel({...payload, creator:userId})).save();
    res.json({ data: savedTask, message: "new task added" });
  } catch (error) {
    console.log("error.message in add task endpoint");
   next(error)
  }
};


//task updating
const updateTask = async (req, res, next) => {
  try {
    //const { userId } = req.user;
    const others  = req.body;
    const {taskId} = req.params
    if (!taskId) {
      throw new Error("taskid doesnt exist or nothing to update");
    }
    else if (!(await taskModel.findById(taskId))){
       throw new Error("task not found");
    }

    //checking if duedate exists
    if (others.dueDate) {
     const dateObject = new Date(others.dueDate); //converting date string to date object before saving in db
     others["dueDate"] = dateObject;
    }

    const updatedTask = await taskModel.findByIdAndUpdate(taskId, { ...others }, { new: true });
    return res.json({ data: updatedTask, message: "task updated" });
  } catch (error) {
   // console.log("something wrong at updatetask endpoint", error.message);
    next(error);
  }
};


//endpoint for deleting task
const deleteTask = async (req, res, next) => {
  try {
    //const { userId } = req?.user;
    const {taskId} = req?.params; //we get taskId from the query string

    if (!taskId) {
      throw new Error("task id doesnt exist");
    } 
    else if (!(await taskModel.findById(taskId))) {
      throw new Error("task not found");
    }

    const deletedTask = await taskModel.findByIdAndDelete(taskId);
    return res.json({ data: deletedTask, message: "task deleted" });
  } catch (error) {
    console.log("error.message at delete endpoint");
   next(error);
  }
};


export { allTask, addTask, updateTask, deleteTask, getTask };
