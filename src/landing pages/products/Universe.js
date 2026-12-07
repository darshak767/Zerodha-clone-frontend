import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  const partners = [
    {
      name: "Zerodha Fund House",
      image: "/media/images/zerodhaFundhouse.png",
      description:
        "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
      url: "#",
    },
    {
      name: "Streak",
      image: "/media/images/streakLogo.png",
      description:
        "Systematic trading platform that allows you to create and backtest strategies without coding.",
      url: "#",
    },
    {
      name: "Sensibull",
      image: "/media/images/sensibullLogo.svg",
      description:
        "Options trading platform that lets you create strategies, analyze positions, and examine market data.",
      url: "#",
    },
    {
      name: "Smallcase",
      image: "/media/images/smallcaseLogo.png",
      description:
        "Thematic investing platform that helps you invest in diversified baskets of stocks or ETFs.",
      url: "#",
    },
    {
      name: "GoldenPi",
      image: "/media/images/goldenpiLogo.png",
      description:
        "Platform for investing in bonds and fixed-income securities.",
      url: "#",
    },
    {
      name: "Ditto",
      image: "/media/images/dittoLogo.png",
      description:
        "Personalized advice on life and health insurance, without spam or mis-selling.",
      url: "#",
    },
  ];

  return (
    <section className="container py-5">
      <h2 className="text-center h1 my-5">The Zerodha Universe</h2>
      <p className="text-center text-muted mb-5">
        Extend your trading and investment experience even further with our
        partner platforms
      </p>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4 g-lg-5 text-center">
        {partners.map((partner) => (
          <div className="col" key={partner.name}>
            <a
              href={partner.url}
              className="d-block text-decoration-none text-dark h-100"
            >
              <img
                src={partner.image}
                alt={partner.name}
                className="img-fluid mx-auto d-block mb-3"
                style={{ maxHeight: "55px" }}
              />
              <p className="mb-0 text-muted">{partner.description}</p>
            </a>
          </div>
        ))}
      </div>
      <div className="text-center mt-5">
        <Link to="/signup" className="btn btn-primary px-4 px-md-5 py-2 fs-5">
          Sign up for free
        </Link>
      </div>
    </section>
  );
} 

export default Universe;
