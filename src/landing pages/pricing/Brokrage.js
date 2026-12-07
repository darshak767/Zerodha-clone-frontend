import React from "react";

function Brokrage() {
  const equityCharges = [
    ["Brokerage", "Zero", "0.03% or ₹20/order", "0.03% or ₹20/order", "₹20/order"],
    ["STT/CTT", "0.1% on buy & sell", "0.025% on sell", "0.05% on sell", "As applicable"],
    ["SEBI charges", "₹10/crore", "₹10/crore", "₹10/crore", "₹10/crore"],
  ];

  const accountCharges = [
    ["Individual account", "Free"],
    ["Minor account", "Free"],
    ["NRI account", "₹500"],
    ["HUF account", "Free online / ₹500 offline"],
    ["Partnership, LLP & corporate", "₹500 offline"],
  ];

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h2 className="h3 mb-4">Brokerage charges</h2>
          <div className="table-responsive mb-5">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Charges</th>
                  <th scope="col">Equity delivery</th>
                  <th scope="col">Equity intraday</th>
                  <th scope="col">F&amp;O futures</th>
                  <th scope="col">F&amp;O options</th>
                </tr>
              </thead>
              <tbody>
                {equityCharges.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th scope="row" key={cell}>{cell}</th>
                      ) : (
                        <td key={cell}>{cell}</td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="h3 mb-4">Charges for account opening</h2>
          <div className="table-responsive mb-5">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Account type</th>
                  <th scope="col">Charges</th>
                </tr>
              </thead>
              <tbody>
                {accountCharges.map(([account, charge]) => (
                  <tr key={account}>
                    <th scope="row">{account}</th>
                    <td>{charge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="h3 mb-3">Demat AMC</h2>
          <p className="text-muted mb-2">
            Free for the first year for resident individual accounts.
          </p>
          <ul className="text-muted mb-0">
            <li>BSDA holdings up to ₹4 lakh: free.</li>
            <li>BSDA holdings from ₹4 lakh to ₹10 lakh: ₹100/year plus GST.</li>
            <li>BSDA holdings above ₹10 lakh: ₹300/year plus GST.</li>
            <li>Non-BSDA account: ₹300/year plus GST.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Brokrage;