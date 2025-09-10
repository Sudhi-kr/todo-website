import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = express.Router();

// GET /api/tasks
router.get("/", async (_req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

// POST /api/tasks
router.post("/", async (req, res) => { 
  try{
  const { title, startTime, endTime } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Task 'text' is required" });
  }
  const task = new Task({ title: title.trim(), startTime, endTime });
  await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to add task" });
  }
});


// PUT /api/tasks/:id
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }
  const { completed, text } = req.body || {};
  const update = {};
  if (typeof completed === "boolean") update.completed = completed;
  if (typeof text === "string" && text.trim()) update.text = text.trim();

  const task = await Task.findByIdAndUpdate(id, update, { new: true });
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }
  const task = await Task.findByIdAndDelete(id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json({ message: "Task deleted", id: task._id });
});

export default router;
