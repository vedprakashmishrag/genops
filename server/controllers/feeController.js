import Student from "../models/studentModel.js";
import Fee from "../models/feeModel.js";

import asyncHandler from "../utils/asyncHandler.js";

const createFeeRecord = asyncHandler(async (req, res) => {
  const { description, student, amount, totalDue, paidAmount, dueDate } =
    req.body;

  const fee = await Fee.create({
    description,
    student,
    amount,
    totalDue,
    paidAmount,
    dueDate,
  });

  res.status(201).json({
    success: true,
    data: fee,
  });
});

//display all fees with student names and paging
const getAllFees = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const fees = await Fee.find()
    .populate("student", "name")
    .skip((page - 1) * limit)
    .limit(limit);
  const total = await Fee.countDocuments();
  res.status(200).json({
    success: true,
    data: fees,
    pagination: {
      total,
      page,
      limit,
    },
  });
});

//Fee History

const getFeeHistoryById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const fee = await Fee.findById(id).populate("student", "name");
  if (!fee) {
    return res.status(404).json({
      success: false,
      message: "Fee not found",
    });
  }
  res.status(200).json({
    success: true,
    data: fee,
    status: "success",
  });
});

//deposit fee

const depositFee = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { amount } = req.body;

  const fee = await Fee.findById(id);
  if (!fee) {
    return res.status(404).json({
      success: false,
      message: "Fee not found",
    });
  }

  fee.paidAmount += amount;
  fee.status = fee.paidAmount >= fee.totalDue ? "paid" : "partial";
  fee.paidAt = fee.status === "paid" ? Date.now() : fee.paidAt;

  await fee.save();

  res.status(200).json({
    success: true,
    data: fee,
  });
});

//update fee

const updateFee = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { description, amount, totalDue, dueDate, academicYear } = req.body;

  const fee = await Fee.findById(id);
  if (!fee) {
    return res.status(404).json({
      success: false,
      message: "Fee not found",
    });
  }

  fee.description = description || fee.description;
  fee.amount = amount || fee.amount;
  fee.totalDue = totalDue || fee.totalDue;
  fee.dueDate = dueDate || fee.dueDate;
  fee.academicYear = academicYear || fee.academicYear;

  await fee.save();

  res.status(200).json({
    success: true,
    data: fee,
  });
});

//soft delete fee

const softDeleteFee = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const fee = await Fee.findById(id);
  if (!fee) {
    return res.status(404).json({
      success: false,
      message: "Fee not found",
    });
  }

  fee.isDeleted = true;
  await fee.save();

  res.status(200).json({
    success: true,
    data: fee,
  });
});

export {
  createFeeRecord,
  getAllFees,
  getFeeHistoryById,
  depositFee,
  updateFee,
  softDeleteFee,
};
