const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/students", studentRoutes);

const startServer = async () => {
  try {
    await connectDB();               // waits for MongoDB connection
    app.listen(5000, () => console.log("Server running on port 5000"));
  } catch (error) {
    console.log("Server Error:", error);
  }
};

startServer();