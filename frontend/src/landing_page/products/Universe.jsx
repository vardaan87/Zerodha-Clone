const Universe = () => {
  return (
    <div className="container">
      <div className="row mt-5 text-center g-3">
        <h3 className="mt-5 text-body">The Zerodha Universe</h3>
        <p className="fs-6 mt-3 mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-6 col-lg-4 p-2">
          <img
            src="images/smallcaseLogo.png"
            className="img-fluid"
            width="140"
            alt="Smallcase"
          />
          <p className="text-small text-muted">Thematic investing platform</p>
        </div>

        <div className="col-6 col-lg-4 p-2">
          <img
            src="images/sensibullLogo.svg"
            className="img-fluid"
            width="140"
            alt="Sensibull"
          />
          <p className="text-small text-muted">Options trading platform</p>
        </div>

        <div className="col-6 col-lg-4 p-2">
          <img
            src="images/streakLogo.png"
            className="img-fluid"
            width="140"
            alt="Streak"
          />
          <p className="text-small text-muted">Algo trading platform</p>
        </div>

        <div className="col-6 col-lg-4 p-2">
          <img
            src="images/zerodhaFundhouse.png"
            className="img-fluid"
            width="140"
            alt="Zerodha Fundhouse"
          />
          <p className="text-small text-muted">Investment management</p>
        </div>

        <div className="col-6 col-lg-4 p-2">
          <img
            src="images/dittoLogo.png"
            className="img-fluid"
            width="120"
            alt="Ditto"
          />
          <p className="text-small text-muted">Insurance platform</p>
        </div>

        <div className="col-6 col-lg-4 p-2">
          <img
            src="images/tijori1.svg"
            className="img-fluid"
            width="140"
            alt="Tijori"
          />
          <p className="text-small text-muted">Research and analytics</p>
        </div>
        <div className="d-flex justify-content-center mt-3 ">
          <button className="btn btn-primary fs-5 px-4 py-2">
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
};

export default Universe;
