import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import Todo from "./models/Todo.js";  // ✅ Import the Todo model
import Monthly from "./models/MonthlyTodo.js";
import taskRoutes from "./routes/taskRoutes.js";
import monthlyTodoRoutes from "./routes/monthlyTodoRoutes.js";


dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // lets you read JSON bodies in requests
//app.use(cors({ origin: "*" })); // allows frontend to access backend
app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"],
}));

app.use("/api/taskRoutes", taskRoutes);
app.use("/api/monthly-todos", monthlyTodoRoutes);


// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

/*  app.listen(port, () =>{
  console.log(`✅ Server running on http://localhost:${PORT}`);}
)*/
// Test route
app.get("/", (req, res) => {
  res.send("Hello, MongoDB is connected!");
});

/* ==============================
   TODO ROUTES (API endpoints)
   ============================== */

// 1. Get all todos (sorted by newest first)
app.get("/api/taskRoutes", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Create a new todo
app.post("/api/taskRoutes", async (req, res) => {
  try {
    const { title, startTime, endTime } = req.body;
    const todo = new Todo({ title, startTime, endTime });
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: "Failed to create todo" });
  }
});

// 3. Update a todo (mark as completed or not)
app.put("/api/taskRoutes/:id", async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      { completed: req.body.completed },
      { new: true } // return updated doc
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4. Delete a todo
app.delete("/api/taskRoutes/:id", async (req, res) => {
  try {
    const deletedTask=await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTask){ return res.status(403).json({ error: "Task not found" });
  }
    res.json({ message: "Todo deleted",id:req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ============================== */
// ✅ MONTHLY TO-DO ROUTES (newly added)
app.get("/api/monthly-todos", async (req, res) => {
  const tasks = await Monthly.find().sort({ createdAt: 1 });
  res.json(tasks);
});
app.post("/api/monthly-todos", async (req, res) => {
try{
  const todo = new Monthly(req.body);
  await todo.save();
  res.json(todo);
}catch (err) {
    console.error("Error saving monthly task:", err);
    res.status(500).json({ error: "Failed to save task" });
  }
});
app.delete("/api/monthly-todos/:id", async (req, res) => {
  await Monthly.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

/* ============================== */

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
app.use(cors());
