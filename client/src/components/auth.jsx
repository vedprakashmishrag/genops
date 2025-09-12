import React, { useState, useEffect } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { useLocation, useNavigate } from "react-router-dom";

const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(true);

  // Detect mode from URL query (?mode=login or ?mode=register)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const mode = params.get("mode");
    setShowLogin(mode !== "register");
  }, [location.search]);

  // Simple state for form fields
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handlers
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Add login logic here
    alert(`Login: ${loginData.email}`);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Add registration logic here
    alert(`Register: ${registerData.email}`);
  };

  // Toggle between login/register and update URL
  const handleToggle = () => {
    const newMode = showLogin ? "register" : "login";
    navigate(`/auth?mode=${newMode}`);
  };

  return (
    <HelmetProvider>
      <Helmet>
        <title>GenOps - Login/Register</title>
        <meta
          name="description"
          content="A Complete MERN Stack Application with Modern Features like CRUD, RESTful API, Paging, Sorting, Filtering, and more."
        />
      </Helmet>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-header  text-center">
                <h4>{showLogin ? "Login" : "Register"}</h4>
              </div>
              <div className="card-body">
                {showLogin ? (
                  <form onSubmit={handleLoginSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-center">
                      <button type="submit" className="btn btn-secondary w-50">
                        Login
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={registerData.name}
                        onChange={handleRegisterChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        value={registerData.password}
                        onChange={handleRegisterChange}
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-center">
                      <button type="submit" className="btn btn-success w-50">
                        Register
                      </button>
                    </div>
                  </form>
                )}
                <div className="text-center mt-3">
                  <button className="btn btn-link" onClick={handleToggle}>
                    {showLogin
                      ? "Don't have an account? Register"
                      : "Already have an account? Login"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
};

export default Auth;
