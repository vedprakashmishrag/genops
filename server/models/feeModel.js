import { Schema, model } from "mongoose";

const feeSchema = new Schema(
	{
		description: {
			type: String,
			required: true,
		},
		student: {
			type: Schema.Types.ObjectId,
			ref: "Student",
			required: true,
		},
		amount: {
			type: Number,
			required: true,
		},
		totalDue: {
			type: Number,
			required: true,
		},
		status: {
			type: String,
			enum: ["paid", "unpaid", "pending"],
			default: "unpaid",
		},
		paidAmount: {
			type: Number,
			required: true,
		},
		createdAt: {
			type: Date,
			default: Date.now,
		},
		dueDate: {
			type: Date,
			required: true,
		},
		paidAt: {
			type: Date,
		},
		academicYear: {
			type: String,
			required: true,
		},
		updatedAt: {
			type: Date,
			default: Date.now,
		},
		isDeleted: {
			type: Boolean,
			default: false,
		},
		/*   addedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
		},
		updatedBy: {
			type: Schema.Types.ObjectId,
			ref: "User",
		}, */
	},
	{ timestamps: true }
);

const Fee = model("Fee", feeSchema);

export default Fee;
