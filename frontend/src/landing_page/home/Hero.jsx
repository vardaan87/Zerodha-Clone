import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

const Hero = () => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["token"]);

  return (
    <div className="container py-4 py-md-5">
      <div className="row text-center justify-content-center">
        <img
          src="images/homeHero.png"
          alt="Hero Section Image"
          width="900"
          className="img-fluid mb-4 mb-md-5"
        />
        <h1 className="fs-3"> Invest in Everything</h1>
        <p className="fs-5">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>

        {!cookies.token && (
          <div className="d-flex justify-content-center">
            <button
              className="btn btn-primary fs-5 px-4 py-2"
              onClick={() => navigate("/signup")}
            >
              Sign up for free
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Hero;
