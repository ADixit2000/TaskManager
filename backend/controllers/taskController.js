import { create } from "domain";
import Task from "../models/taskModel.js";

// Create a new task
export async function createTask(req, res) {
  const { title, description, priority, dueDate, completed } = req.body;
  if (!title || !dueDate) {
    return res
      .status(400)
      .json({ success: false, message: "Title and Due Date are required" });
  }
  try {
    const task = new Task({
      title,
      description,
      priority,
      dueDate,
      completed: completed === "Yes" || completed === true,
      owner: req.user.id,
    });
    await task.save();
    res.status(201).json({ success: true, task });
  } catch (error) {
    console.log(error);
    res.status(400).json({ success: false, message: error.message });
  }
}

// Get all tasks for the logged-in user
export async function getTasks(req, res) {
  try {
    const tasks = await Task.find({ owner: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: `Server Error ${error.message}` });
  }
}

//Get a  single task by id (must belong to the user)
export async function getTaskById(req, res) {
  const { id } = req.params.id;
  try {
    const task = await Task.findOne({ _id: id, owner: req.user.id });
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, task });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: `Server Error ${error.message}` });
  }
}

// Update a task by id (must belong to the user)--- doubt
export const updateTask = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.completed !== undefined) {
      data.completed = data.completed === "Yes" || data.completed === true;
    }
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      data,
      { new: true, runValidators: true }
    );
    if (!updatedTask) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, task: updatedTask });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: `Server Error ${error.message}` });
  }
};

//delete a task
export const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });
    if (!deletedTask) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, task: deletedTask });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: `Server Error ${error.message}` });
  }
};
