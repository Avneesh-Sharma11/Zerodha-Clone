import React from 'react'

export const Awards = () => {
  return (
    <div className='container mt-5 py-5'>
      <div className='row align-items-center'>

        {/* Left Image */}
        <div className="col-lg-6 col-12 text-center p-4">
          <img
            src="./assets/largestBroker.svg"
            alt="Largest Broker"
            className="img-fluid"
          />
        </div>

        {/* Right Content */}
        <div className="col-lg-6 col-12 fs-6 p-4">
          <h2 className='mb-4'>
            Largest Stock Broker in India
          </h2>
          <p>
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>
          <div className="row mt-4">
            <div className="col-md-6 col-12">
              <ul>
                <li><p>Futures and Option</p></li>
                <li><p>Commodity derivatives</p></li>
                <li><p>Currency derivatives</p></li>
              </ul>
            </div>

            <div className="col-md-6 col-12">
              <ul>
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li><p>Bonds and Govt. Securities</p></li>
              </ul>
            </div>

          </div>

          {/* Bottom Logos */}
          <div className="mt-4 text-center text-lg-start">
            <img
              src="./assets/pressLogos.png"
              alt="Press Logos"
              className="img-fluid"
              style={{ maxWidth: "90%" }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}