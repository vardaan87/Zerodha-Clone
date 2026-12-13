import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const SignUp = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });

  const { email, password, username } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({ ...inputValue, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/signup`,
        inputValue,
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
        setTimeout(() => navigate("/"), 1000);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
          <div className="card border shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h1 className="h3 text-center mb-2">Create an account</h1>
              <p className="text-secondary text-center mb-4">
                Open your account to get started.
              </p>

              <form onSubmit={handleSubmit} className="d-grid gap-3">
                <div>
                  <label className="form-label" htmlFor="signup-email">
                    Email
                  </label>
                  <input
                    className="form-control"
                    id="signup-email"
                    type="email"
                    name="email"
                    value={email}
                    placeholder="Enter your email"
                    onChange={handleOnChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="signup-username">
                    Username
                  </label>
                  <input
                    className="form-control"
                    id="signup-username"
                    type="text"
                    name="username"
                    value={username}
                    placeholder="Enter your username"
                    onChange={handleOnChange}
                    autoComplete="username"
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="signup-password">
                    Password
                  </label>
                  <input
                    className="form-control"
                    id="signup-password"
                    type="password"
                    name="password"
                    value={password}
                    placeholder="Enter your password"
                    onChange={handleOnChange}
                    autoComplete="new-password"
                    required
                  />
                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Sign up
                </button>

                <p className="text-center text-secondary mb-0">
                  Already have an account?{" "}
                  <Link to="/login" className="link-primary fw-semibold">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </main>
  );
};

export default SignUp;
