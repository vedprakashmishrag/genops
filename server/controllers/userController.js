import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { upload } from "../config/multerConfig.js";

//create user
const createUser = asyncHandler(async (req, res) => {
	const { name, email, password } = req.body;

	if (!name || !email || !password) {
		return res.status(400).json({ message: "All fields are required" });
	}

	const newUser = new User({ name, email, password });
	await newUser.save();

	res.status(201).json({
		message: "User created successfully",
		status: "success",
		data: newUser,
	});
});

//login
const loginUser = asyncHandler(async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({ message: "Email and password are required" });
	}

	const user = await User.findOne({ email });
	if (!user) {
		return res.status(404).json({ message: "User not found" });
	}

	const isMatch = await user.matchPassword(password);
	if (!isMatch) {
		return res.status(401).json({ message: "Invalid email or password" });
	}

	res.status(200).json({
		message: "User logged in successfully",
		status: "success",
		data: user,
	});
});

//update profile of user with image upload with multer
const updateUserProfile = asyncHandler(async (req, res) => {
	const userId = req.params.id;
	const { name, email } = req.body;
	const profileImage = req.file ? req.file.path : null;

	if (!userId) {
		return res.status(400).json({ message: "User ID is required" });
	}

	if (!name || !email) {
		return res.status(400).json({ message: "Name and email are required" });
	}

	const updatedData = { name, email };
	if (profileImage) {
		updatedData.profileImage = profileImage;
	}

	const updatedUser = await User.findByIdAndUpdate(userId, updatedData, {
		new: true,
		runValidators: true,
	});

	if (!updatedUser) {
		return res.status(404).json({ message: "User not found" });
	}

	res.status(200).json({
		message: "User profile updated successfully",
		status: "success",
		data: updatedUser,
	});
});
