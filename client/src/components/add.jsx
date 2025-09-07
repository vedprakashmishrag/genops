import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createStudent } from "../app/slices/studentSlices";

const AddStudent = () => {
	const dispatch = useDispatch();
	const student = useSelector((state) => state.students);

	const { error, students: AddedStudent } = student;

	const { message } = AddedStudent[0] || {};
	useEffect(() => {
		if (error) {
			console.error("Error adding student:", error);
		}
	}, [error]);
	return (
		<div className="container mt-5">
			<div className="row justify-content-center">
				<div className="col-md-6">
					<div className="card">
						<div className="card-header">
							<h2 className="text-center">Add Student</h2>
						</div>
						<div className="card-body">
							{error && <div className="alert alert-danger">{error}</div>}
							{message && <div className="alert alert-success">{message}</div>}
							<form
								onSubmit={(e) => {
									e.preventDefault();
									const name = e.target.name.value;
									const age = e.target.age.value;
									const email = e.target.email.value;
									// Dispatch the createStudent action here
									dispatch(createStudent({ name, age, email }));
									e.target.reset(); // Reset the form after submission
								}}
							>
								<div className="mb-3">
									<label htmlFor="name" className="form-label">Student Name</label>
									<input
										className="form-control"
										type="text"
										name="name"
										placeholder="Enter student name"
										required
									/>
								</div>
								<div className="mb-3">
									<label htmlFor="age" className="form-label">Student Age</label>
									<input
										className="form-control"
										type="number"
										name="age"
										placeholder="Enter student age"
										min="1"
										max="120"
										required
									/>
								</div>
								<div className="mb-3">
									<label htmlFor="email" className="form-label">Student Email</label>
									<input
										className="form-control"
										type="email"
										name="email"
										placeholder="Enter student email"
										required
									/>
								</div>
								<button className="btn btn-primary w-100" type="submit">
									Add Student
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AddStudent;
