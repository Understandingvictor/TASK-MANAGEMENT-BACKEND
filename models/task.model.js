import mongoose, { Mongoose } from "mongoose";

const taskSchema = new mongoose.Schema({
  taskName: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  dueDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ["completed", "incompleted"],
    default: "incompleted",
  },
  category: {
    type: String,
    enum: ["work", "personal", "learning", "health & fitness", "finance"],
    default: " ",
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
    required: true,
  },
});

const taskModel = mongoose.model("Posts", taskSchema);
export default taskModel;
