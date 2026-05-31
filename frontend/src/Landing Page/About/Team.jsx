import React from "react";

export const Team = () => {
  return (
    <div className="container p-5">
      <div className="row fs-3 text-center ">
        <h1>People</h1>
      </div>
      <div className="team-section row ">
        <div className="col-lg-5 col-12 hero-col text-center">
          <img src="./assets/nithinKamath.jpg" className="rounded-circle mt-5" style={{width:"90%"}} />
          <p className="mt-5 fs-4">Nithin Kamath</p>
          <p className="mt-2 text-muted">Founder, CEO</p>
        </div>
        <div className="col-lg-7 col-12 hero-col">
          <p className="mt-lg-5 ">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p className="">
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p className="">
            Playing basketball is his zen.
            <br />
            <br />
            Connect on Homepage / TradingQnA / Twitter
          </p>
        </div>
      </div>
    </div>
  );
};
