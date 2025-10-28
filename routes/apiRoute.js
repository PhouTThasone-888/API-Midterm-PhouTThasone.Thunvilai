const express = require("express");

const studentController = require("../controllers/studentControllers");

// const apiRouter = express.Router();

// Root path: /

// apiRouter.get("/", studentController.handleGreeting);

// Students path: /students

// apiRouter.get("/students", studentController.handleGetStudents);
// module.exports = apiRouter;


const inventoryController = require("../controllers/inventorycontrollers");

const apiRouter = express.Router();
apiRouter.get("/", inventoryController.handleGreeting);

apiRouter.get("/bbank", inventoryController.handleGetinventory);
module.exports = apiRouter;
