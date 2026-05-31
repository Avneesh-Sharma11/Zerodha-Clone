import React from "react";

export const Education = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Image */}
        <div className="col-lg-6 col-12 text-center p-4">
          <img
            src="./assets/education.svg"
            alt="Education"
            className="img-fluid"
          />
        </div>

        {/* Right Content */}
        <div className="col-lg-6 col-12 fs-6 p-4">
          <h2 className="mb-4">Free and open market education</h2>
          <p className="mb-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            Varsity{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          <p className="mb-4 mt-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            TradingQ&A{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
};
