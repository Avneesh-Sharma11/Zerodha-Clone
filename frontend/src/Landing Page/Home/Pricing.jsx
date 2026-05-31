import React from "react";

export const Pricing = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center py-5">
        {/* Left Content */}
        <div className="col-lg-5 col-12 mb-5 mb-lg-0">
          <h2 className="mb-3">Unbeatable pricing</h2>

          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <a href="" style={{ textDecoration: "none" }}>
            See pricing{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        {/* Space only on large screen */}
        <div className="col-lg-1 d-none d-lg-block"></div>

        {/* Pricing Cards */}
        <div className="col-lg-6 col-12">
          <div className="row text-center g-4">
            <div className="col-md-6 col-12">
              <div className="border p-4 h-100 rounded">
                <h1 className="mb-4">₹0</h1>
                <p>
                  Free equity delivery and
                  <br />
                  direct mutual funds
                </p>
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className="border p-4 h-100 rounded">
                <h1 className="mb-4">₹20</h1>
                <p>Intraday and F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
