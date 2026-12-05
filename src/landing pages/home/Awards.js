import React from 'react';

function Awards() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-5 text-center text-lg-start">
          <img
            src="/media/images/largestBroker.svg"
            alt="Zerodha largest stock broker award"
            className="img-fluid"
          />
        </div>

        <div className="col-12 col-lg-7">
          <h1 className="h2 mb-3">Largest Stock Broker in India</h1>
          <p className="text-muted mb-4">
            2+ Million Zerodha clients contribute to over 15% of all retail
            trading volume in India daily by trading and investing in:
          </p>

          <div className="row mb-4">
            <div className="col-sm-6">
              <ul className="ps-3 mb-2 mb-sm-0">
                <li className="mb-2">Stocks &amp; IPOs</li>
                <li className="mb-2">Commodity derivatives</li>
                <li>Direct Mutual Funds</li>
              </ul>
            </div>
            <div className="col-sm-6">
              <ul className="ps-3 mb-0">
                <li className="mb-2">Futures &amp; options</li>
                <li className="mb-2">Currency derivatives</li>
                <li>Bonds and govt. securities</li>
              </ul>
            </div>
          </div>

          <img
            src="/media/images/pressLogos.png"
            alt="Press coverage for Zerodha"
            className="img-fluid"
          />
        </div>
      </div>
    </section>
  );
}

export default Awards;