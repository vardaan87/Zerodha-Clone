import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const [cookies, removeCookie] = useCookies([]);
  const [username, setUsername] = useState(null);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "nav-link active text-primary fw-semibold"
      : "nav-link text-muted";
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        setUsername(null);
        return;
      }

      try {
        const { data } = await axios.post(
          "http://localhost:3002/verify",
          {},
          { withCredentials: true }
        );

        const { status, user } = data;
        if (status) {
          setUsername(user);
        } else {
          removeCookie("token");
          setUsername(null);
        }
      } catch (error) {
        removeCookie("token");
        setUsername(null);
      }
    };

    verifyCookie();
  }, [cookies, removeCookie]);

  const logout = () => {
    removeCookie("token");
    setUsername(null);
    navigate("/signup");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
      <div className="container p-1">
        <NavLink className="navbar-brand" to="/" onClick={scrollToTop}>
          <img src="images/logo.svg" alt="Zerodha Logo" className="w-25" />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink to="/about" className={navLinkClass} onClick={scrollToTop}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/product"
                className={navLinkClass}
                onClick={scrollToTop}
              >
                Product
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/pricing" className={navLinkClass} onClick={scrollToTop}>
                Pricing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/support" className={navLinkClass} onClick={scrollToTop}>
                Support
              </NavLink>
            </li>

            {/* 🔐 AUTH BASED UI */}
            {username ? (
              <>
                <li className="nav-item d-flex align-items-center ms-3 fw-semibold">
                  Hi, {username}
                </li>
                <li className="nav-item ms-3">
                  <button
                    onClick={logout}
                    className="btn btn-outline-danger btn-sm"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <NavLink
                  to="/signup"
                  className={navLinkClass}
                  onClick={scrollToTop}
                >
                  Signup
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
