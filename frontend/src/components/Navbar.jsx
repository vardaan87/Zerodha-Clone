import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";
import kiteLogo from "../assets/zerodha-kite-logo.png";
import consoleLogo from "../assets/zerodha-console.png";
import kiteConnectLogo from "../assets/zerodha-kite-connect.png";
import coinLogo from "../assets/zerodha-mutual-funds.png";

const Navbar = () => {
  const navigate = useNavigate();
  const [cookies, removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState(null);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "nav-link active text-primary fw-semibold"
      : "nav-link text-muted";
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const handleNavigation = () => {
    scrollToTop();
    setIsNavOpen(false);
    setIsProductsOpen(false);
    setIsUserMenuOpen(false);
  };

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        setUsername(null);
        return;
      }

      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/verify`,
          {},
          { withCredentials: true },
        );

        const { status, user } = data;
        if (status) {
          setUsername(user);
        } else {
          removeCookie("token");
          setUsername(null);
        }
      } catch (error) {
        console.error("Session verification failed:", error);
        removeCookie("token");
        setUsername(null);
      }
    };

    verifyCookie();
  }, [cookies, removeCookie]);

  useEffect(() => {
    const closeMenuOnDesktop = () => {
      if (window.matchMedia("(min-width: 992px)").matches) {
        setIsNavOpen(false);
      }
    };

    window.addEventListener("resize", closeMenuOnDesktop);
    return () => window.removeEventListener("resize", closeMenuOnDesktop);
  }, []);

  const logout = () => {
    removeCookie("token");
    setUsername(null);
    handleNavigation();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
      <div className="container p-1">
        <NavLink className="navbar-brand" to="/" onClick={handleNavigation}>
          <img
            src="images/logo.svg"
            alt="Zerodha Logo"
            width="150"
            className="img-fluid"
          />
        </NavLink>

        <div
          className={`collapse navbar-collapse${isNavOpen ? " show position-absolute top-100 end-0 bg-body-tertiary shadow rounded-3 p-3 z-3" : ""}`}
          id="navbarSupportedContent"
          style={
            isNavOpen
              ? {
                  width: "min(22rem, calc(100vw - 1rem))",
                  maxHeight: "calc(100vh - 4.5rem)",
                  overflowY: "auto",
                }
              : undefined
          }
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3">
            {!username && (
              <li className="nav-item">
                <NavLink
                  to="/signup"
                  className={navLinkClass}
                  onClick={handleNavigation}
                >
                  Signup
                </NavLink>
              </li>
            )}

            <li className="nav-item">
              <NavLink
                to="/about"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/product"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/pricing"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                Pricing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/support"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                Support
              </NavLink>
            </li>

            {username ? (
              <li className="nav-item dropdown ms-lg-3">
                <button
                  type="button"
                  className="nav-link dropdown-toggle text-muted fw-semibold d-flex align-items-center gap-2"
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setIsUserMenuOpen((open) => !open)}
                >
                  Hi, {username}
                </button>
                <div className={`dropdown-menu dropdown-menu-end${isUserMenuOpen ? " show" : ""}`}>
                  <button type="button" className="dropdown-item" onClick={logout}>Logout</button>
                </div>
              </li>
            ) : null}
          </ul>
        </div>
        <div className="dropdown ms-4">
          <button
            className="btn p-2 border-0 d-flex flex-column align-items-center justify-content-center gap-1"
            type="button"
            aria-label="Toggle products menu"
            aria-expanded={isProductsOpen}
            aria-controls="products-menu-panel"
            onClick={() => {
              setIsProductsOpen((open) => !open);
              if (window.matchMedia("(max-width: 991px)").matches) {
                setIsNavOpen((open) => !open);
              }
            }}
          >
            <svg width="24" height="20" viewBox="0 0 24 20" aria-hidden="true">
              <path d="M2 3h20M2 10h20M2 17h20" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <div
            className={`dropdown-menu dropdown-menu-end p-3 shadow border rounded-0${isProductsOpen ? " show" : ""}`}
            id="products-menu-panel"
            aria-label="Zerodha products"
            style={{
              position: "fixed",
              top: "4.5rem",
              right: "1rem",
              width: "min(50rem, calc(100vw - 2rem))",
              maxWidth: "calc(100vw - 2rem)",
              maxHeight: "calc(100vh - 5.5rem)",
              boxSizing: "border-box",
              overflowY: "auto",
              overflowX: "clip",
            }}
          >
            <div className="row row-cols-2 row-cols-lg-4 g-2 mx-0">
              {[
                { name: "Kite", description: "Trading platform", image: kiteLogo, to: username ? "http://localhost:5174/" : "/login?redirect=dashboard" },
                { name: "Console", description: "Backoffice", image: consoleLogo, to: "/product#console" },
                { name: "Kite Connect", description: "Trading APIs", image: kiteConnectLogo, to: "/product#kite-connect" },
                { name: "Coin", description: "Mutual funds", image: coinLogo, to: "/product#coin" },
              ].map((product) => (
                product.name === "Kite" ? (
                  <a key={product.name} href={product.to} className="col text-decoration-none text-secondary" onClick={handleNavigation}>
                    <div className="d-flex h-100 flex-column align-items-center justify-content-center gap-2 p-3 py-4 text-center rounded">
                      <img src={product.image} alt="" width="42" height="42" className="object-fit-contain" />
                      <span className="fw-medium">{product.name}</span>
                      <span className="text-body-secondary small">{product.description}</span>
                    </div>
                  </a>
                ) : (
                  <NavLink key={product.name} to={product.to} className="col text-decoration-none text-secondary" onClick={handleNavigation}>
                    <div className="d-flex h-100 flex-column align-items-center justify-content-center gap-2 p-3 text-center rounded">
                      <img src={product.image} alt="" width="42" height="42" className="object-fit-contain" />
                      <span className="fw-medium">{product.name}</span>
                      <span className="text-body-secondary small">{product.description}</span>
                    </div>
                  </NavLink>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
