import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { useSelector, useDispatch } from "react-redux";
import { fetchAllStudentsWithPaging } from "../app/slices/studentSlices";

const Home = () => {
	const dispatch = useDispatch();
	const { data, totalPages, currentPage } = useSelector(
		(state) => state.students.students
	);

	const getAllStudents = data || [];

	React.useEffect(() => {
		dispatch(fetchAllStudentsWithPaging({ page: 1, limit: 5 }));
	}, [dispatch]);

	return (
		<>
			<HelmetProvider>
				<Helmet>
					<title>GenOps - Home</title>
					<meta
						name="description"
						content="A Complete MERN Stack Application with Modern Features like CRUD, RESTful API, Paging, Sorting, Filtering, and more."
					/>
				</Helmet>
				<div className="container-fluid bg-light min-vh-100">
					<div className="bg-dark text-white py-4 mb-3 rounded-5">
						<div className="container">
							<div className="row align-items-center">
								<div className="col-lg-8">
									<h6 className="display-6 fw-bold mb-3">General Operations</h6>
									<p className="lead mb-0">
										Complete MERN Stack Application with Modern Features
									</p>
								</div>
							</div>
						</div>
					</div>

					<div className="container">
						<div className="row mb-5">
							<div className="col-12">
								<div className="card shadow-sm">
									<div className="card-header bg-white">
										<div className="card-title display-6 mb-0">LIST</div>
										<div className="info">
											<small>Paging Example</small>
										</div>
									</div>
									<div className="card-body">
										<div className="table-responsive">
											<table className="table table-hover">
												<thead className="table-dark">
													<tr>
														<th>Name</th>
														<th>Age</th>
														<th>Email</th>
														<th>Action</th>
													</tr>
												</thead>
												<tbody>
													{getAllStudents.map((student) => (
														<tr key={student._id}>
															<td className="fw-medium">{student.name}</td>
															<td>{student.age}</td>
															<td>{student.email}</td>
															<td>
																<a
																	href={`/details/${student._id}`}
																	className="btn btn-info"
																>
																	View
																</a>
															</td>
														</tr>
													))}
												</tbody>
											</table>
										</div>

										<div className="d-flex justify-content-between align-items-center mt-3">
											<button
												className="btn btn-outline-primary"
												onClick={() =>
													dispatch(
														fetchAllStudentsWithPaging({
															page: Math.max(1, currentPage - 1),
															limit: 5,
														})
													)
												}
												disabled={currentPage === 1}
											>
												Previous
											</button>
											<span className="text-muted">
												Page {currentPage} of {totalPages}
											</span>
											{currentPage < totalPages && (
												<button
													className="btn btn-primary"
													onClick={() =>
														dispatch(
															fetchAllStudentsWithPaging({
																page: currentPage + 1,
																limit: 5,
															})
														)
													}
												>
													Next
												</button>
											)}
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="row">
							<div className="col-12">
								<div className="card shadow-sm">
									<div className="card-header bg-dark text-white">
										<h3 className="card-title mb-0 text-center">
											Project Features
										</h3>
									</div>
									<div className="card-body p-4">
										<div className="row g-3">
											{[
												{
													name: "CRUD: Create, Read, Update, Delete",
													color: "primary",
												},
												{ name: "RESTful API", color: "secondary" },
												{ name: "Paging", color: "success" },
												{ name: "Sorting", color: "warning" },
												{ name: "Filtering", color: "danger" },
												{ name: "Search", color: "info" },
												{ name: "Image Uploading", color: "danger" },
												{ name: "Authentication", color: "warning" },
												{
													name: "Role-Based Access Control (RBAC)",
													color: "secondary",
												},
												{ name: "File Handling", color: "info" },
												{ name: "Excel File Operations", color: "success" },
											].map((feature, index) => (
												<div key={index} className="col-md-6 col-lg-4">
													<div className="d-flex align-items-center p-3 bg-light rounded">
														<span
															className={`badge bg-${feature.color} rounded-pill me-3`}
															style={{ width: "12px", height: "12px" }}
														></span>
														<span className="fw-medium">{feature.name}</span>
													</div>
												</div>
											))}
										</div>

										<div className="text-center mt-5 p-4 bg-primary bg-opacity-10 rounded">
											<h4 className="text-primary mb-3">
												Welcome to the MERN Stack Application!
											</h4>
											<p className="text-muted mb-2">
												This is a comprehensive example of ReactJs, ExpressJs,
												MongoDB, and NodeJs integration.
											</p>
											<p className="text-muted mb-2">
												Feel free to explore, download, and modify the code as
												you like.
											</p>
											<p className="text-muted mb-3">
												Enjoy your coding journey!
											</p>
											<p className="fw-bold text-primary fs-5">
												Have a great day! 🚀
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</HelmetProvider>
		</>
	);
};

export default Home;
