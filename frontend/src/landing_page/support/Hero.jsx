const Hero = () => {
  return (
    <div className="container  mt-5">
      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <h1 className="fs-2 text-body">Support Portal</h1>
        <button className="btn btn-primary fs-6">My Tickets</button>
      </div>
      <div className="input-group input-group-lg mt-3 text-muted mb-5">
        <span className="input-group-text" id="inputGroup-sizing-lg">
          <i className="fa fa-search" aria-hidden="true"></i>
        </span>
        <input
          type="text"
          className="form-control"
          aria-label="Sizing example input"
          aria-describedby="inputGroup-sizing-lg"
          placeholder="Ex: How do I open my account, How do i activate F&O"
        />
      </div>
    </div>
  );
};
export default Hero;
