import React from "react";

export const Stats = () => {
  return (
    <div className="container mt-5 py-2">
      <div className="row align-items-center py-5">
        {/* Left Content */}
        <div className="col-lg-5 col-12 p-lg-5 p-3">
          <h2 className="fs-3 mb-5">Trust with confidence</h2>
          <h3 className="mt-5 fs-4">Customer-first always</h3>
          <p className="text-muted">
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>
          <h3 className="mt-5 fs-4">No spam or gimmicks</h3>

          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like. Our
            philosophies.
          </p>
          <h3 className="mt-5 fs-4">The Zerodha universe</h3>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h3 className="mt-5 fs-4">Do better with money</h3>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>

        {/* Right Image */}
        <div className="col-lg-7 col-12 text-center mt-5 mt-lg-0">
          <img
            src="./assets/ecosystem.png"
            alt="ecosystem"
            className="img-fluid"
            style={{ maxWidth: "95%" }}
          />
          <div className="text-center fs-6 mt-4">
            <a href="" style={{ textDecoration: "none" }}>
              Explore our products{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <span className="d-inline-block mx-3 my-2"></span>
            <a href="" style={{ textDecoration: "none" }}>
              Try Kite demo{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
