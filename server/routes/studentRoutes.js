import express from "express";
import {
	getAllStudents,
	getStudentById,
	createStudent,
	updateStudent,
	deleteStudent,
	getAllStudentsPaging,
	studentSortingByField,
	searchStudentByField,
} from "../controllers/studentController.js";

const router = express.Router();

// Route students
// Route for getting all students
router.get("/all", getAllStudents);

// Route for getting all students with paging
router.get("/dd", getAllStudentsPaging);

//sorting by field
router.get("/all/sort/:sortBy/:order", studentSortingByField);

//searching by field
router.get("/search/:field/:value", searchStudentByField);

// Route for getting a specific student
router.get("/:id", getStudentById);

// Route for creating a new student
router.post("/", createStudent);

// Route for updating a student
router.post("/update/:id", updateStudent);

// Route for deleting a student
router.delete("/:id", deleteStudent);

export default router;
