const express = require("express");
const router = express.Router();

const courseController = require("../controllers/coursecontroller");

router.get("/", courseController.home);

router.get("/getdata", courseController.getcourse);

router.get("/insertdata", courseController.insertpage);

router.post("/createdata", courseController.addCourse);

router.get("/edit/:userid", courseController.editCourse);

router.post("/update/:userid", courseController.updateCourse);

router.get("/delete/:id", courseController.deleteCourse);

router.get("/search", courseController.searchCourse);

module.exports = router;