import { Schema, model } from "mongoose";

const studentSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 0
    },
   email: {
        type: String,
        required: true,
        trim: true
    },
    avatar:{
        type: String,
        default: "https://www.gravatar.com/avatar/00000000000000000000000000000000"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Student = model("Student", studentSchema);

export default Student;