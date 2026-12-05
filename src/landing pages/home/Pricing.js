import React from "react";

function Pricing() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-5">
          <h1 className="h2 mb-3">Unbeatable pricing</h1>
          <p className="text-muted mb-4">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="/pricing" className="text-decoration-none">
            See pricing <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>

        <div className="col-12 col-lg-7">
          <div className="row g-0 text-center">
            <div className="col-12 col-sm-6 border p-4">
              <h2 className="h4 mb-3">₹0</h2>
              <p className="mb-0">Free account opening</p>
            </div>
            <div className="col-12 col-sm-6 border p-4">
              <h2 className="h4 mb-3">₹20</h2>
              <p className="mb-0">Intraday and F&amp;O</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
