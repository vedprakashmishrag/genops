import Student from "../models/studentModel.js";
import asyncHandler from "../utils/asyncHandler.js";

//studentSortingByField with pagination
const studentSortingByField = asyncHandler(async (req, res) => {
  const { sortBy, order } = req.params;

  console.log({ sortBy, order });
  const validSortFields = ["name", "age", "email"];
  if (sortBy && !validSortFields.includes(sortBy)) {
    return res.status(400).json({ message: "Invalid sort field" });
  }
  const sortOrder = order === "desc" ? -1 : 1;

  const students = await Student.find()
    .sort({ [sortBy]: sortOrder })
    .exec();

  res.status(200).json({
    data: students,
    message: "Students fetched successfully",
    status: "success",
  });
});

//search Student By Field
const searchStudentByField = asyncHandler(async (req, res) => {
  const { field, value } = req.params;
  if (!field || !value) {
    return res.status(400).json({ message: "Field and value are required" });
  }

  const validFields = ["name", "age", "email"];
  if (!validFields.includes(field)) {
    return res.status(400).json({ message: "Invalid search field" });
  }

  const students = await Student.find({
    [field]: { $regex: value, $options: "i" },
  });
  if (students.length === 0) {
    return res.status(404).json({ message: "No students found" });
  }

  res.status(200).json({
    data: students,
    status: "success",
  });
});

const getAllStudentsPaging = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const paging = req.query.paging; // Remove default "true" to allow for cases where paging is not explicitly set
  const startIndex = (page - 1) * limit;

  if (
    isNaN(page) ||
    isNaN(limit) ||
    page < 1 ||
    limit < 1 ||
    (paging && paging.toLowerCase() !== "true") // Check if paging is explicitly "true" or not provided
  ) {
    return res.status(400).json({ message: "Invalid page or limit" });
  }

  const students = await Student.find().skip(startIndex).limit(limit);
  const totalStudents = await Student.countDocuments();

  res.status(200).json({
    data: students,
    message: "data fetched successfully",
    status: "success",
    totalPages: Math.ceil(totalStudents / limit),
    currentPage: page,
    totalStudents: totalStudents,
    perPageCount: students.length,
  });
});

const getStudentById = asyncHandler(async (req, res) => {
  const studentId = req.params.id;
  if (!studentId) {
    return res.status(400).json({ message: "Student ID is required" });
  }

  const studentDetails = await Student.findById(studentId).exec();
  if (!studentDetails) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json({
    studentDetails,
    message: "Student details fetched successfully",
    status: "success",
  });
});

const createStudent = asyncHandler(async (req, res) => {
  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newStudent = new Student({ name, age, email });
  await newStudent.save();

  res.status(201).json({
    message: "Student created successfully",
    status: "success",
    data: newStudent,
  });
});

const updateStudent = asyncHandler(async (req, res) => {
  const studentId = req.params.id;
  const { name, age, email } = req.body;

  if (!studentId) {
    return res.status(400).json({ message: "Student ID is required" });
  }

  if (!name || !age || !email) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const updatedStudent = await Student.findByIdAndUpdate(
    studentId,
    { name, age, email },
    { new: true, runValidators: true }
  );

  if (!updatedStudent) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json({
    studentDetails: updatedStudent,
    message: "Student updated successfully",
    status: "success",
  });
});

const deleteStudent = asyncHandler(async (req, res) => {
  const studentId = req.params.id;

  if (!studentId) {
    return res.status(400).json({ message: "Student ID is required" });
  }

  const student = await Student.findByIdAndDelete(studentId);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json({ message: "Student deleted successfully" });
});

export {
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getAllStudentsPaging,
  studentSortingByField,
  searchStudentByField,
};
