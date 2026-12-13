import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const handleError = (err) => toast.error(err, { position: "bottom-left" });

  const handleSuccess = (msg) =>
    toast.success(msg, { position: "bottom-left" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/login`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      const { success, message } = data;

      if (success) {
        handleSuccess(message);
        e.target.reset();
        if (
          new URLSearchParams(window.location.search).get("redirect") ===
          "dashboard"
        ) {
          window.location.assign("http://localhost:5174/");
          return;
        }
        navigate("/");
      } else {
        handleError(message);
      }
    } catch (error) {
      handleError(
        error.response?.data?.message ||
          "Unable to connect to the server. Please try again.",
      );
    }
  };

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
          <div className="card border shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h1 className="h3 text-center mb-2">Welcome back</h1>
              <p className="text-secondary text-center mb-4">
                Log in to your Zerodha account.
              </p>

              <form onSubmit={handleSubmit} className="d-grid gap-3">
                <div>
                  <label className="form-label" htmlFor="login-email">
                    Email
                  </label>
                  <input
                    className="form-control"
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="login-password">
                    Password
                  </label>
                  <input
                    className="form-control"
                    id="login-password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />
                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Log in
                </button>

                <p className="text-center text-secondary mb-0">
                  Don’t have an account?
                  <Link to="/signup" className="link-primary fw-semibold">
                    Sign up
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

export default Login;
