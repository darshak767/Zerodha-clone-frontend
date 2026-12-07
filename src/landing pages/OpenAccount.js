import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="container py-5 text-center">
      <h1 className="h2 mb-3">Open a Zerodha account</h1>
      <p className="text-muted mb-4">
        Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O
        trades.
      </p>
      <Link
        to="/signup"
        className="btn btn-primary px-4 px-md-5 py-2 fs-5"
      >
        Sign up for free
      </Link>
    </section>
  );
}

export default OpenAccount;
