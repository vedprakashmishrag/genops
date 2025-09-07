import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
	getStudentById,
	updateStudent,
	clearError,
} from "../app/slices/studentSlices";

const Details = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const { students, loading, error } = useSelector((state) => state.students);
	const [showEdit, setShowEdit] = useState(false);
	const [updateSuccess, setUpdateSuccess] = useState(false);

	const student = students[0]?.studentDetails || students[0];

	useEffect(() => {
		dispatch(getStudentById(id));
		return () => dispatch(clearError());
	}, [dispatch, id]);

	const handleUpdate = async (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		const updatedData = {
			name: formData.get("name").trim(),
			age: parseInt(formData.get("age")),
			email: formData.get("email").trim(),
		};

		try {
			await dispatch(
				updateStudent({ id: student._id, ...updatedData })
			).unwrap();
			setShowEdit(false);
			setUpdateSuccess(true);
			setTimeout(() => setUpdateSuccess(false), 3000);
		} catch (err) {
			console.error("Update failed:", err);
		}
	};

	if (loading)
		return (
			<div className="container mt-5">
				<div className="text-center">
					<div className="spinner-border" role="status">
						<span className="visually-hidden">Loading...</span>
					</div>
				</div>
			</div>
		);

	if (error)
		return (
			<div className="container mt-5">
				<div className="alert alert-danger">{error}</div>
				<button className="btn btn-secondary" onClick={() => navigate("/")}>
					Back to Home
				</button>
			</div>
		);

	if (!student)
		return (
			<div className="container mt-5">
				<div className="alert alert-warning">No student found</div>
				<button className="btn btn-secondary" onClick={() => navigate("/")}>
					Back to Home
				</button>
			</div>
		);

	return (
		<div className="container mt-5">
			<div className="row justify-content-center">
				<div className="col-md-8">
					<div className="card">
						<div className="card-header d-flex justify-content-between align-items-center">
							<h2 className="mb-0">Student Details</h2>
							<button
								className="btn btn-outline-secondary btn-sm"
								onClick={() => navigate("/")}
							>
								← Back
							</button>
						</div>
						<div className="card-body">
							{updateSuccess && (
								<div className="alert alert-success alert-dismissible fade show">
									Student updated successfully!
									<button
										type="button"
										className="btn-close"
										onClick={() => setUpdateSuccess(false)}
									></button>
								</div>
							)}

							<div className="student-details">
								<div className="row mb-3">
									<div className="col-sm-3">
										<strong>ID:</strong>
									</div>
									<div className="col-sm-9">{student._id}</div>
								</div>
								<div className="row mb-3">
									<div className="col-sm-3">
										<strong>Name:</strong>
									</div>
									<div className="col-sm-9">{student.name}</div>
								</div>
								<div className="row mb-3">
									<div className="col-sm-3">
										<strong>Age:</strong>
									</div>
									<div className="col-sm-9">{student.age}</div>
								</div>
								<div className="row mb-3">
									<div className="col-sm-3">
										<strong>Email:</strong>
									</div>
									<div className="col-sm-9">{student.email}</div>
								</div>

								<button
									className="btn btn-primary"
									onClick={() => setShowEdit(!showEdit)}
									disabled={loading}
								>
									{showEdit ? "Cancel Edit" : "Edit Student"}
								</button>
							</div>

							{showEdit && (
								<div className="edit-form mt-4 border-top pt-4">
									<h4>Edit Student Information</h4>
									<form onSubmit={handleUpdate}>
										<div className="mb-3">
											<label htmlFor="name" className="form-label">
												Name *
											</label>
											<input
												className="form-control"
												type="text"
												id="name"
												name="name"
												defaultValue={student.name}
												required
												minLength="2"
												maxLength="50"
											/>
										</div>
										<div className="mb-3">
											<label htmlFor="age" className="form-label">
												Age *
											</label>
											<input
												className="form-control"
												type="number"
												id="age"
												name="age"
												defaultValue={student.age}
												min="1"
												max="120"
												required
											/>
										</div>
										<div className="mb-3">
											<label htmlFor="email" className="form-label">
												Email *
											</label>
											<input
												className="form-control"
												type="email"
												id="email"
												name="email"
												defaultValue={student.email}
												required
												maxLength="100"
											/>
										</div>
										<div className="d-flex gap-2">
											<button
												type="submit"
												className="btn btn-success"
												disabled={loading}
											>
												{loading ? (
													<>
														<span
															className="spinner-border spinner-border-sm me-2"
															role="status"
														></span>
														Updating...
													</>
												) : (
													"Save Changes"
												)}
											</button>
											<button
												type="button"
												className="btn btn-secondary"
												onClick={() => setShowEdit(false)}
												disabled={loading}
											>
												Cancel
											</button>
										</div>
									</form>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Details;
