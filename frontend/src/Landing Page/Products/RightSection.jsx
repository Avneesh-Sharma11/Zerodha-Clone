import React from "react";

export const RightSection = ({
  imageURL,
  productName,
  productDesription,
  learnMore,
}) => {
  return (
    <div className="container py-5">
      <div className="row align-items-center gy-5">
        <div className="col-lg-1 d-none d-lg-block"></div>
        <div className="col-lg-4 col-12 px-lg-4 text-lg-start">
          <h2>{productName}</h2>
          <p className="mt-4 fs-5 text-muted">{productDesription}</p>
          <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Kite Connect{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="col-lg-1 d-none d-lg-block"></div>
        <div className="col-lg-6 col-12 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "100%" }}
          />
        </div>
      </div>
    </div>
  );
};
