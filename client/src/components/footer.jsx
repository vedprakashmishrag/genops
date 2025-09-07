import React from "react";

const Footer = () => {
	return (
		<footer className="bg-dark text-light py-4 mt-5">
			<div className="container text-center">
				<div className="mb-2">
					&copy; 2025 <strong>GenOps App</strong> &mdash; All rights reserved.
				</div>
				<div className="mb-2">
					<a href="#" className="text-light mx-2 text-decoration-underline">
						Privacy Policy
					</a>
					|
					<a href="#" className="text-light mx-2 text-decoration-underline">
						Contact
					</a>
				</div>
				<div>
					<a href="#" className="text-light mx-2" aria-label="Twitter">
						<i className="bi bi-twitter"></i>
					</a>
					<a href="#" className="text-light mx-2" aria-label="GitHub">
						<i className="bi bi-github"></i>
					</a>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
