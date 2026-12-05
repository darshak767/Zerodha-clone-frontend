import React from "react";

function States() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-6">
          <h1 className="h2 mb-4">Trust with confidence</h1>

          <h2 className="h5 mb-2">Customer-first always</h2>
          <p className="text-muted mb-4">
            That's why 1.8+ crore customers trust Zerodha with ~₹9 lakh crores
            of equity investments, making us India’s largest broker and
            contributing to 15% of daily retail exchange volumes in India.
          </p>

          <h2 className="h5 mb-2">No spam or gimmicks</h2>
          <p className="text-muted mb-4">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High-quality apps that you use at your pace, the way you like.
          </p>

          <h2 className="h5 mb-2">Do better with money</h2>
          <p className="text-muted mb-4">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>

          <h2 className="h5 mb-2">The Zerodha universe</h2>
          <p className="text-muted mb-0">
            Not just an app, but a whole ecosystem. Our investments in 30+ fintech
            startups offer you tailored services specific to your needs.
          </p>
        </div>

        <div className="col-12 col-lg-6 text-center">
          <img
            src="/media/images/ecosystem.png"
            alt="Zerodha ecosystem"
            className="img-fluid mb-4"
          />
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a
              href="https://zerodha.com/our-ecosystem/"
              className="btn-link text-decoration-none"
            >
              Explore Our Products <i className="fa-solid fa-arrow-right ms-1"></i>
            </a>
            <a
              href="https://zerodha.com/our-ecosystem/"
              className="btn-link text-decoration-none"
            >
              Try Kite demo <i className="fa-solid fa-arrow-right ms-1"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default States;
