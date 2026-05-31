import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-light border-top mt-5 py-5">
      <div className="container">
        {/* Top Footer */}
        <div className="row gy-5">
          {/* Logo Section */}
          <div className="col-lg-4 col-md-6 col-12">
            <img
              src="./assets/logo.svg"
              alt="logo"
              className="img-fluid mb-4"
              style={{ maxWidth: "170px" }}
            />

            <p className="text-muted small lh-lg">
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-4 fs-5">
              <a href="" className="text-secondary">
                <i className="fa-brands fa-x-twitter"></i>
              </a>

              <a href="" className="text-secondary">
                <i className="fa-brands fa-facebook"></i>
              </a>

              <a href="" className="text-secondary">
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a href="" className="text-secondary">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
            <div className="mt-4">
              <img src=".\assets\googlePlayBadge.svg" alt="" />{" "}
              <img src=".\assets\appstoreBadge.svg" alt="" />
            </div>
          </div>

          {/* Company */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="fw-bold mb-4">Company</h6>

            <div className="d-flex flex-column gap-2">
              <a href="" className="text-decoration-none text-muted">
                About
              </a>
              <a href="" className="text-decoration-none text-muted">
                Products
              </a>
              <a href="" className="text-decoration-none text-muted">
                Pricing
              </a>
              <a href="" className="text-decoration-none text-muted">
                Referral programme
              </a>
              <a href="" className="text-decoration-none text-muted">
                Careers
              </a>
              <a href="" className="text-decoration-none text-muted">
                Zerodha.tech
              </a>
            </div>
          </div>

          {/* Support */}
          <div className="col-lg-3 col-md-6 col-6">
            <h6 className="fw-bold mb-4">Support</h6>

            <div className="d-flex flex-column gap-2">
              <a href="" className="text-decoration-none text-muted">
                Contact
              </a>
              <a href="" className="text-decoration-none text-muted">
                Support portal
              </a>
              <a href="" className="text-decoration-none text-muted">
                Z-Connect blog
              </a>
              <a href="" className="text-decoration-none text-muted">
                Downloads
              </a>
            </div>
          </div>

          {/* Account */}
          <div className="col-lg-3 col-md-6 col-12">
            <h6 className="fw-bold mb-4">Account</h6>

            <div className="d-flex flex-column gap-2">
              <a href="" className="text-decoration-none text-muted">
                Open an account
              </a>
              <a href="" className="text-decoration-none text-muted">
                Fund transfer
              </a>
              <a href="" className="text-decoration-none text-muted">
                60 day challenge
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-5 text-secondary" />

        {/* Bottom Text */}
        <div className="text-muted small" style={{ lineHeight: "1.9" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
};
