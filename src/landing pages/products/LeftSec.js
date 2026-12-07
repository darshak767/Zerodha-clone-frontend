import React from "react";

function LeftSec({
  imgurl,
  productName,
  productDesc,
  tryDemoUrl,
  learnMore,
  googleplay,
  appstore,
}) {
  return (
    <section className="container">
      <div className="row align-items-center justify-content-center py-5 g-4 g-lg-5">
        <div className="col-12 col-md-6 text-center">
          <img src={imgurl} alt={productName} className="img-fluid mx-auto" />
        </div>

        <div className="col-12 col-md-6">
          <h2 className="h3">{productName}</h2>
          <p className="text-muted">{productDesc}</p>
          <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
            {tryDemoUrl && <a href={tryDemoUrl}>Try Demo</a>}
            {learnMore && <a href={learnMore}>Learn More</a>}
          </div>
          <a href={googleplay}>
            <img
              src="/media/images/googlePlayBadge.svg"
              alt="Google Play"
              className="me-2 mb-2"
            />
          </a>
          <a href={appstore}>
            <img
              src="/media/images/appstoreBadge.svg"
              alt="App Store"
              className="me-2"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default LeftSec;
