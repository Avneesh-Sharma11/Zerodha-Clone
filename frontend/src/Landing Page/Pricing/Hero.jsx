import React from "react";

export const Hero = () => {
  return (
    <div className="container py-5 mt-3">
      <div className="row text-center mt-5">
        <h2>Charges</h2>
        <h3 className="fs-5 mt-2 text-muted">
          List of all charges and taxes
        </h3>
      </div>
      <div className="row mt-5 text-center">
        <div className="col-lg-4 col-md-6 col-12 p-4">
          <img
            src="./assets/pricing0.svg"
            alt=""
            className="img-fluid"
            style={{ width: "60%" }}
          />
          <h2 className="mt-4">Free equity delivery</h2>
          <p className="fs-5 text-muted mt-3">
            All equity delivery investments (NSE, BSE), are absolutely free —
            ₹0 brokerage.
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 p-4">
          <img
            src="./assets/intradayTrades.svg"
            alt=""
            className="img-fluid"
            style={{ width: "60%" }}
          />
          <h2 className="mt-4">Intraday and F&O trades</h2>
          <p className="fs-5 text-muted mt-3">
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
            Flat ₹20 on all option trades.
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 p-4">
          <img
            src="./assets/pricingMF.svg"
            alt=""
            className="img-fluid"
            style={{ width: "60%" }}
          />
          <h2 className="mt-4">Free direct MF</h2>
          <p className="fs-5 text-muted mt-3">
            All direct mutual fund investments are absolutely free — ₹0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
};