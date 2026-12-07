import React from "react";

function Hero() {
  return (
    <section className="container text-center py-5 border-bottom">
      <h1 className="mb-3">Zerodha Products</h1>
      <p className="text-muted fs-5 mb-3">Sleek, modern, and intuitive trading platforms</p>
      <p className="mb-0">
        Check out our{" "}
        <a href="www" className="text-decoration-none">
          investment offerings <i className="fa-solid fa-arrow-right ms-1"></i>
        </a>
      </p>
    </section>
  );
}

export default Hero;
