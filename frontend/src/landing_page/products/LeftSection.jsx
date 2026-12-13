const LeftSection = ({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <div className="container">
      <div className="row align-items-center g-3">
        <div className="col-12 col-md-6 p-3 p-md-5">
          <img src={imageUrl} alt={productName} className="img-fluid" />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5">
          <h1 className="fs-3">{productName}</h1>
          <p>{productDescription}</p>
          <div className="d-flex flex-wrap gap-3">
            <a
              href={tryDemo}
              className="text-decoration-none"
            >
              Try Demo &nbsp;
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href={learnMore} className="text-decoration-none">
              Learn more &nbsp;
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="mt-4 d-flex flex-wrap align-items-center gap-3">
            <a href={googlePlay}>
              <img src="images/googlePlayBadge.svg" alt="Get it on Google Play" className="img-fluid" />
            </a>
            <a href={appStore}>
              <img src="images/appstoreBadge.svg" alt="Download on the App Store" className="img-fluid" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LeftSection;
