import React from "react";

const NotFound = () => {
  return (
    <div className="container p-5 m-5 ">
      <h1 className="" style={{fontSize:"100px"}}>404</h1>
      <p className="fs-4 mt-3">
        We couldn’t find the page <br /> you were looking for.{" "}
        <a href="/" className="text-decoration-none">Visit Zerodha’s home page</a>
      </p>
    </div>
  );
};

export default NotFound;
