import React from "react";

export const LeftSection = ({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <div className="container py-5">
      <div className="row align-items-center gy-5">
        <div className="col-lg-6 col-12 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "100%" }}
          />
        </div>
        <div className="col-lg-1 d-none d-lg-block"></div>
        <div className="col-lg-4 col-12 px-lg-4 text-lg-start">
          <h2>{productName}</h2>
          <p className="mt-4 fs-5 text-muted">{productDesription}</p>
          <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try demo{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn more{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="d-flex flex-row flex-sm-row gap-5 mt-2 p-3">
            <a href={googlePlay}>
              <img
                src="assets/googlePlayBadge.svg"
                alt="Google Play"
                className="img-fluid"
                style={{ maxWidth: "180px" }}
              />
            </a>
            <a href={appStore}>
              <img
                src="assets/appstoreBadge.svg"
                alt="App Store"
                className="img-fluid"
                style={{ maxWidth: "180px" }}
              />
            </a>
          </div>
        </div>
        <div className="col-lg-1 d-none d-lg-block"></div>
      </div>
    </div>
  );
};
