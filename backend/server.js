require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const workoutsRoutes = require("./routes/workouts");
const userRoutes = require("./routes/user");

// express app
const app = express();

// middleware
app.use(express.json()); // for parsing application/json

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
}); //to log request details

// routes
app.use("/api/workouts", workoutsRoutes);
app.use("/api/user", userRoutes);

//connect to db
mongoose
  .connect(process.env.MONG_URI)
  .then(() => {
    // listen for requests
    app.listen(process.env.PORT, () => {
      console.log(
        `Connected to DB & Server is running on port ${process.env.PORT}`
      );
    });
  })
  .catch((error) => {
    console.log("Error connecting to MongoDB:", error);
  });
