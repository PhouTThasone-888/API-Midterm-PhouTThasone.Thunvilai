const express = require("express");

const studentController = require("../controllers/studentControllers");

const apiRouter = express.Router();

// Root path: /

apiRouter.get("/", studentController.handleGreeting);

// Students path: /students

apiRouter.get("/students", studentController.handleGetStudents);
module.exports = apiRouter;