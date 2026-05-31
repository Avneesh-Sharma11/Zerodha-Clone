import React from "react";

export const Hero = () => {
  return (
    <div className="container py-5 py-lg-3">
      <div className="row text-center fs-5">
        <div className="col-12">
          <img
            src="./assets/homeHero.png"
            alt="Hero image"
            className="img-fluid mb-5"
            style={{ maxWidth: "70%" }}
          />
        </div>
        <div className="col-12">
          <h2 className="mt-3">Invest in everything</h2>
          <p className="mt-3 text-muted">
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
          <button className="btn btn-primary fs-5 mt-4 mb-5 px-4 py-2">
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
};
