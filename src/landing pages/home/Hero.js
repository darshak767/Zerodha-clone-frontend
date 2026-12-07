import React from 'react';
import { Link } from 'react-router-dom';


function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12">
          <img
            src="/media/images/homeHero.png"
            alt="Invest with Zerodha"
            className="img-fluid mx-auto mb-4"
          />
          <h1 className="display-6 mt-4 mb-3">Invest in everything</h1>
          <p className="lead mx-auto mb-4">
            Online platform to invest in stocks, IPOs, derivatives, mutual
            funds, ETFs, bonds, and more.
          </p>
          <Link to="/signup" className="btn btn-primary px-4 px-md-5 py-2 fs-5">
            Sign up for free
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;