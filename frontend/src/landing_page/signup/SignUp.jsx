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
        "http://localhost:3002/signup",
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
    <div style={styles.page}>
      <div style={styles.form_container}>
        <h2 style={styles.heading}>Signup Account</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              onChange={handleOnChange}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              type="text"
              name="username"
              value={username}
              placeholder="Enter your username"
              onChange={handleOnChange}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              name="password"
              value={password}
              placeholder="Enter your password"
              onChange={handleOnChange}
            />
          </div>

          <button style={styles.button} type="submit">
            Submit
          </button>

          <span>
            Already have an account?{" "}
            <Link to="/login" style={styles.link}>
              Login
            </Link>
          </span>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

const styles = {
  page: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(143,187,204,1) 35%, rgba(0,212,255,1) 100%)",
    fontFamily: "Verdana, Geneva, Tahoma, sans-serif",
  },

  form_container: {
    backgroundColor: "#fff",
    padding: "2rem 3rem",
    borderRadius: "0.5rem",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "8px 8px 24px rgba(66, 68, 90, 1)",
  },

  heading: {
    margin: "1rem 0",
    padding: "0.6rem 0",
    color: "rgba(0, 212, 255, 1)",
    textAlign: "center",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.4rem",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
  },

  label: {
    fontSize: "1.2rem",
    color: "#656262",
  },

  input: {
    border: "none",
    borderBottom: "1px solid gray",
    padding: "0.5rem",
    fontSize: "1.1rem",
    outline: "none",
  },

  button: {
    backgroundColor: "rgba(0, 212, 255, 1)",
    color: "#fff",
    border: "none",
    padding: "0.6rem",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: "0.3rem",
  },

  link: {
    textDecoration: "none",
    color: "rgba(0, 212, 255, 1)",
  },
};

export default SignUp;
