const RightSection = ({
  imageUrl,
  productName,
  productDescription,
  linkName,
  linkHref,
}) => {
  return (
    <div className="container">
      <div className="row align-items-center g-3">
        <div className="col-12 col-md-6 order-2 order-md-1 p-3 p-md-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <a href={linkHref} className="text-decoration-none">
            {linkName}&nbsp;
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <div className="col-12 col-md-6 order-1 order-md-2 p-3 p-md-5">
          <img src={imageUrl} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
};
export default RightSection;
