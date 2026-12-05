import React from "react";

function Education() {
  return (
    <section className="container py-5">
      <div className="row align-items-center gy-4 gx-lg-5">
        <div className="col-12 col-lg-6 text-center text-lg-start">
          <img
            src="/media/images/education.svg"
            alt="Zerodha market education"
            className="img-fluid"
          />
        </div>

        <div className="col-12 col-lg-6">
          <h1 className="h2 mb-3">Free and open market education</h1>
          <p className="text-muted mb-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="https://zerodha.com/varsity/"
            className="d-inline-block text-decoration-none mb-4"
          >
            Explore Varsity <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>

          <p className="text-muted mb-2">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market-related queries.
          </p>
          <a
            href="https://tradingqna.com/"
            className="d-inline-block text-decoration-none"
          >
            TradingQ&A <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Education;
