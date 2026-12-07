import React from "react";

function Hero() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="mb-2">Charges</h1>
        <p className="text-muted mb-0">List of all charges and taxes</p>
      </div>

      <div className="row g-4 g-lg-5 text-center">
        <div className="col-12 col-md-4">
          <img
            src="/media/images/pricing0.svg"
            alt="Zero brokerage"
            className="img-fluid mx-auto d-block mb-3"
            style={{ maxHeight: "140px" }}
          />
          <h2 className="h4">Free equity delivery</h2>
          <p className="text-muted mb-0">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-12 col-md-4">
          <img
            src="/media/images/intradayTrades.svg"
            alt="Intraday and F&O trades"
            className="img-fluid mx-auto d-block mb-3"
            style={{ maxHeight: "140px" }}
          />
          <h2 className="h4">Intraday and F&O trades</h2>
          <p className="text-muted mb-0">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-12 col-md-4">
          <img
            src="/media/images/pricing0.svg"
            alt="Free direct mutual funds"
            className="img-fluid mx-auto d-block mb-3"
            style={{ maxHeight: "140px" }}
          />
          <h2 className="h4">Free direct MF</h2>
          <p className="text-muted mb-0">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
