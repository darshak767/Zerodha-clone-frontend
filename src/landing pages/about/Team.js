import React from "react";

function Team() {
  return (
    <section className="container pb-5">
      <h1 className="text-center mb-5">People</h1>
      <div className="row justify-content-center align-items-center g-4">
        <div className="col-12 col-md-5 col-lg-4 text-center">
          <img
            src="/media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded mx-auto d-block w-75"
          />
          <h2 className="h5 mt-3 mb-1">Nithin Kamath</h2>
          <p className="text-muted">Founder, CEO</p>
        </div>

        <div className="col-12 col-md-7 col-lg-6 text-center text-md-start">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p className="d-flex flex-wrap gap-3 mb-0">
            <span>Connect on</span>
            <a
              href="https://nithinkamath.me/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Homepage
            </a>
            <a
              href="https://tradingqna.com/u/nithin/summary"
              target="_blank"
              rel="noopener noreferrer"
            >
              TradingQnA
            </a>
            <a
              href="https://twitter.com/Nithin0dha"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Team;
