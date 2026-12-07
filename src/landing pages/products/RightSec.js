import React from "react";

function RightSec({ imgurl, productName, productDesc, learnMore }) {
  return (
    <section className="container">
      <div className="row align-items-center justify-content-center py-5 g-4 g-lg-5">
        <div className="col-12 col-md-6 order-2 order-md-1">
          <h2 className="h3">{productName}</h2>
          <p className="text-muted">{productDesc}</p>
          <a href={learnMore}>
            Learn More
          </a>
        </div>

        <div className="col-12 col-md-6 order-1 order-md-2 text-center">
          <img src={imgurl} alt={productName} className="img-fluid mx-auto" />
        </div>
      </div>
    </section>
  );
}

export default RightSec;
