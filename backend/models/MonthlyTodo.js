import mongoose from "mongoose";

const monthlyTodoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("MonthlyTodo", monthlyTodoSchema);

/*const MonthlyTodo = mongoose.model("MonthlyTodo", monthlyTodoSchema);

export default MonthlyTodo;*/
