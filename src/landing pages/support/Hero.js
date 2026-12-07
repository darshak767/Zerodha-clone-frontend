import React from "react";

function Hero() {
  return (
    <section className="container py-5 .bg .bg-secondary">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <h1 className="h2 mb-0">Support Portal</h1>
        <button type="button" className="btn btn-primary px-4 align-self-sm-end">
          My tickets
        </button>
      </div>

      <div className="input-group input-group-lg">
        <input
          type="search"
          className="form-control"
          placeholder="Search here..."
          aria-label="Search support"
        />
      </div>
    </section>
  );
}

export default Hero;