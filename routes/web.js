const express = require("express");
const router = express.Router();

const authController = require("../Controller/authController");
const TeacherController = require("../Controller/teachercontroller");

const auth = require('../middleware/auth');
const StudentController = require("../Controller/studentController");

router.post("/login", authController.login);
router.post("/register", authController.register);

router.post("/add-result",auth, TeacherController.addResult);
router.get("/allresult",auth, TeacherController.allResults);

//my result
router.get("/myresult", auth, StudentController.myResults);


module.exports = router;
