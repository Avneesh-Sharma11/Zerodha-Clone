import React from "react";

export const Universe = () => {
  const partners = [
    {
      src: "/assets/smallcaseLogo.png",
      alt: "smallcase",
      desc: "Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.",
    },
    {
      src: "/assets/sensibullLogo.svg",
      alt: "sensibull",
      desc: "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.",
    },
    {
      src: "/assets/tijori.svg",
      alt: "tijori",
      desc: "Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.",
    },
    {
      src: "/assets/zerodhaFundhouse.png",
      alt: "fundhouse",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      src: "/assets/streakLogo.png",
      alt: "streak",
      desc: "Systematic trading platform that allows you to create and backtest strategies without coding.",
    },
    {
      src: "/assets/dittoLogo.png",
      alt: "ditto",
      desc: "Systematic trading platform that allows you to create and backtest strategies without coding.",
    },
  ];

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-lg-7 col-md-9 col-12">
          <h3 className="fw-bold">The Zerodha Universe</h3>
          <p className="mt-3 fs-5 text-muted">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
      </div>

      
      <div className="row row-cols-2 row-cols-md-3 g-4 justify-content-center">
        {partners.map((partner, index) => (
          <div className="col d-flex" key={index}>
            <div className="border rounded-3 p-4 text-center w-100 d-flex flex-column align-items-center justify-content-center">
              <img
                src={partner.src}
                alt={partner.alt}
                className="img-fluid"
                style={{ maxHeight: "60px", objectFit: "contain" }}
              />
              <p className="text-muted small mt-3 mb-0">{partner.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-5">
        <button className="btn btn-primary fs-5 mt-4 mb-5 px-4 py-2">
          Sign up for free
        </button>
      </div>
    </div>
  );
};
