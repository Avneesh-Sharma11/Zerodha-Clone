import React from "react";

export const CreateTicket = () => {
  return (
    <div className="container py-5">

      <h1 className="fs-2 mb-5">
        To create a ticket, select a relevant topic
      </h1>

      <div className="row gy-4">

        {/* 1 */}
        <div className="col-lg-6 col-12">

          <details className="border rounded p-3">

            <summary className="fw-semibold fs-5">
              <i className="fa fa-plus-circle me-2"></i>
              Account Opening
            </summary>

            <ul className="mt-3">
              <li>
                <a href="" className="text-decoration-none">
                  Online Account Opening
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Offline Account Opening
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  NRI Account Opening
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Company & Partnership Accounts
                </a>
              </li>
            </ul>

          </details>
        </div>

        {/* 2 */}
        <div className="col-lg-6 col-12">

          <details className="border rounded p-3">

            <summary className="fw-semibold fs-5">
              <i className="fa fa-user me-2"></i>
              Your Zerodha Account
            </summary>

            <ul className="mt-3">
              <li>
                <a href="" className="text-decoration-none">
                  Change Mobile Number
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Change Email Address
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Reset Password
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Bank Account Update
                </a>
              </li>
            </ul>

          </details>
        </div>

        {/* 3 */}
        <div className="col-lg-6 col-12">

          <details className="border rounded p-3">

            <summary className="fw-semibold fs-5">
              <i className="fa fa-line-chart me-2"></i>
              Trading & Markets
            </summary>

            <ul className="mt-3">
              <li>
                <a href="" className="text-decoration-none">
                  Equity Trading
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  F&O Trading
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Margin Information
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Brokerage Charges
                </a>
              </li>
            </ul>

          </details>
        </div>

        {/* 4 */}
        <div className="col-lg-6 col-12">

          <details className="border rounded p-3">

            <summary className="fw-semibold fs-5">
              <i className="fa fa-credit-card me-2"></i>
              Funds
            </summary>

            <ul className="mt-3">
              <li>
                <a href="" className="text-decoration-none">
                  Add Funds
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Withdraw Funds
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  UPI Issues
                </a>
              </li>

              <li>
                <a href="" className="text-decoration-none">
                  Payment Failure
                </a>
              </li>
            </ul>

          </details>
        </div>

      </div>
    </div>
  );
};