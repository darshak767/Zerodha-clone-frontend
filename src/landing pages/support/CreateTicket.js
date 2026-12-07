import React from "react";

function CreateTicket() {
  const accountSections = [
    "Resident Individual",
    "NRI",
    "Minor",
    "Partnership and HUF",
    "Corporate",
  ];

  const quickLinks = [
    "Track Account Opening",
    "Track segment activation",
    "Intraday margins",
    "Kite user manual",
    "Learn how to create a ticket",
  ];

  return (
    <section className="container py-5">
      <div className="row g-4 g-lg-5">
        <div className="col-12 col-lg-7">
          <h2 className="h4 mb-3">Account opening</h2>
          <div
            className="accordion support-account-accordion"
            id="accountOpeningAccordion"
          >
            {accountSections.map((section, index) => (
              <div className="accordion-item" key={section}>
                <h3 className="accordion-header" id={`accountHeading${index}`}>
                  <button
                    className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#accountCollapse${index}`}
                    aria-expanded={index === 0 ? "true" : "false"}
                    aria-controls={`accountCollapse${index}`}
                  >
                    {section}
                  </button>
                </h3>
                <div
                  id={`accountCollapse${index}`}
                  className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                  aria-labelledby={`accountHeading${index}`}
                  data-bs-parent="#accountOpeningAccordion"
                >
                  <div className="accordion-body">
                    <ul className="list-unstyled mb-0">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <li className="py-1" key={item}>
                          <a
                            href={`#account-${index}-${item}`}
                            className="text-decoration-none"
                          >
                            {section} option {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 col-lg-5 ">
          <ul className="list-unstyled mb-4 bg-warning">
            <li className=" bg-opacity-10 border-start border-primary border-3 px-3 py-3">
              <button type="button" className="btn btn-link text-decoration-none text-dark p-0 text-start">
                Surveillance measures on scrips - December 2026
              </button>
            </li>
            <li className=" bg-opacity-10 border-start border-primary border-3 px-3 py-3 mt-2">
              <button type="button" className="btn btn-link text-decoration-none text-dark p-0 text-start">
                Current takeovers and delisting - December 2026
              </button>
            </li>
          </ul>

          <h2 className="h4 mb-3">Quick links</h2>
          <ol className="list-group list-group-numbered list-group-flush">
            {quickLinks.map((link) => (
              <li
                className="list-group-item ps-2"
                key={link}
              >
                <button type="button" className="btn btn-link text-decoration-none p-0">
                  {link}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default CreateTicket;
