import express from "express";
import MonthlyTodo from "../models/MonthlyTodo.js";

const router = express.Router();

// GET all monthly tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await MonthlyTodo.find().sort({ createdAt: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST new monthly task
router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
     if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }
    
    const task = new MonthlyTodo({ title });
    await task.save();
    res.json(task);
  } catch (err) {
    console.error("Error in POST /monthly-todos:", err);
    res.status(500).json({ error: "Failed to add task" });
  }
});

// PUT update monthly task

router.put("/:id", async (req, res) => {
  try {
    const task = await MonthlyTodo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to update monthly task" });
  }
});

// DELETE monthly task
router.delete("/:id", async (req, res) => {
  try {
    await MonthlyTodo.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete monthly task" });
  }
});

export default router;
