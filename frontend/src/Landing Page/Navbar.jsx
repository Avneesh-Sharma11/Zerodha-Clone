import React from "react";

export const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom fixed-top shadow-sm p-3">
        <div className="container ">
          <a className="navbar-brand" href="/">
            <img
              src="./assets/logo.svg"
              alt="logo"
              className="img-fluid"
              style={{ width: "120px" }}
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto text-center">
              <li className="nav-item">
                <a className="nav-link" href="signup">
                  Signup
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="about">
                  About
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="products">
                  Products
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="pricing">
                  Pricing
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="support">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div style={{ paddingTop: "75px" }}></div>
    </>
  );
};
