import mongoose from "mongoose";

// Define the schema (structure) of a Todo document
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,   // removes extra spaces
  },
  completed: {
    type: Boolean,
    default: false,
  },
   startTime: { 
    type: String 
  }, // store as string (e.g., "10:00 AM")
  endTime: {
     type: String
     },
  completed: {
     type: Boolean,
      default: false 
    },
  createdAt: {
    type: Date,
    default: Date.now, // auto-set when todo is created
  },
});

// Export the model so it can be used in server.js
export default mongoose.model("Todo", todoSchema);
