import { useEffect, useState } from "react";
import axios from "axios";

const ProtectedRoute = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    let isActive = true;

    const verifySession = async () => {
      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/verify`,
          {},
          { withCredentials: true },
        );

        if (!isActive) return;

        if (data.status) {
          setIsAuthorized(true);
          return;
        }
      } catch (error) {
        console.error("Dashboard session verification failed:", error);
      }

      if (isActive) {
        const loginUrl = new URL("/login?redirect=dashboard", "http://localhost:5173");
        window.location.replace(loginUrl.href);
      }
    };

    verifySession();
    return () => {
      isActive = false;
    };
  }, []);

  if (!isAuthorized) {
    return <div className="container py-5 text-center text-secondary">Checking your session…</div>;
  }

  return children;
};

export default ProtectedRoute;
