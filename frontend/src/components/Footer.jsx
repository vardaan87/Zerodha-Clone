import { Link } from "react-router-dom";

const Footer = () => {
  const company = [
    { label: "About", to: "/about" },
    { label: "Products", to: "/product" },
    { label: "Pricing", to: "/pricing" },
    { label: "Referral programme" },
    { label: "Careers" },
    { label: "Zerodha.tech" },
    { label: "Press & media" },
    { label: "Zerodha cares (CSR)" },
  ];

  const support = [
    { label: "Contact", to: "/support" },
    { label: "Support portal", to: "/support" },
    { label: "Z-Connect blog" },
    { label: "List of charges", to: "/pricing" },
    { label: "Downloads & resources" },
  ];

  const account = [
    { label: "Open an account", to: "/signup" },
    { label: "Log in", to: "/login" },
    { label: "Fund transfer" },
    { label: "60 day challenge" },
  ];
  const renderLinks = (links) =>
    links.map(({ label, to }) => {
      const className = "d-block text-muted text-decoration-none mb-1";
      return to ? (
        <Link key={label} to={to} className={className}>
          {label}
        </Link>
      ) : (
        <span key={label} className={className}>
          {label}
        </span>
      );
    });

  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5 pt-5">
        <div className="row">
          {/* Logo and Info */}
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <Link to="/" aria-label="Zerodha home">
              <img
                src="images/logo.svg"
                alt="Logo"
                width="180"
                className="img-fluid mb-3"
              />
            </Link>
            <p className="text-muted small mb-0">
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>

          {/* Company Links */}
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <p className="fw-bold mb-2">Company</p>
            {renderLinks(company)}
          </div>

          {/* Support Links */}
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <p className="fw-bold mb-2">Support</p>
            {renderLinks(support)}
          </div>

          {/* Account Links */}
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <p className="fw-bold mb-2">Account</p>
            {renderLinks(account)}
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-4 mt-md-5 text-muted small">
          <p>
            Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary. Dear Investor,
            if you are subscribing to an IPO, there is no need to issue a
            cheque. Please write the Bank account number and sign the IPO
            application form to authorize your bank to make payment in case of
            allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please{" "}
            <Link to="/support">create a ticket here</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
