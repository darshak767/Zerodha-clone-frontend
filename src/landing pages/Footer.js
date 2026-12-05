import React from "react";

function Footer() {
  return (
    <footer className="site-footer bg-light border-top py-5">
      <div className="container">
        <div className="site-footer__columns">
          <div className="site-footer__brand">
            <img src="/media/images/logo.svg" alt="Zerodha" />
            <p>All Right reserved © 2023 Darshak Rathod. It's just a demo project.</p>
            <ul className="site-footer__social-list site-footer__social-list--bordered">
              <li aria-label="X">
                <i className="fa-brands fa-x-twitter" />
              </li>
              <li aria-label="Facebook">
                <i className="fa-brands fa-facebook" />
              </li>
              <li aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </li>
              <li aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin" />
              </li>
            </ul>
            <ul className="site-footer__social-list">
              <li aria-label="YouTube">
                <i className="fa-brands fa-youtube" />
              </li>
              <li aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp" />
              </li>
              <li aria-label="Telegram">
                <i className="fa-brands fa-telegram" />
              </li>
            </ul>
          </div>

          <div className="site-footer__column">
            <h2>Account</h2>
            <ul>
              <li>
                <a href="/signup">Open demat account</a>
              </li>
              <li>
                <a href="/signup">Minor demat account</a>
              </li>
              <li>
                <a href="/signup">NRI demat account</a>
              </li>
              <li>
                <a href="/signup">HUF demat account</a>
              </li>
              <li>
                <a href="/products">Commodity</a>
              </li>
              <li>
                <a href="/products">Dematerialisation</a>
              </li>
              <li>
                <a href="/products">Fund transfer</a>
              </li>
              <li>
                <a href="/products">MTF</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__column">
            <h2>Support</h2>
            <ul>
              <li>
                <a href="/support">Contact us</a>
              </li>
              <li>
                <a href="/support">Support portal</a>
              </li>
              <li>
                <a href="/support">How to file a complaint?</a>
              </li>
              <li>
                <a href="/support">Status of your complaints</a>
              </li>
              <li>
                <a href="/support">Bulletin</a>
              </li>
              <li>
                <a href="/support">Circular</a>
              </li>
              <li>
                <a href="/support">Z-Connect blog</a>
              </li>
              <li>
                <a href="/support">Downloads</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__column">
            <h2>Company</h2>
            <ul>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/about">Philosophy</a>
              </li>
              <li>
                <a href="/about">Press &amp; media</a>
              </li>
              <li>
                <a href="/about">Careers</a>
              </li>
              <li>
                <a href="/about">Zerodha Cares (CSR)</a>
              </li>
              <li>
                <a href="/about">Zerodha.tech</a>
              </li>
              <li>
                <a href="/about">Open source</a>
              </li>
              <li>
                <a href="/about">Referral program</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__column">
            <h2>Quick links</h2>
            <ul>
              <li>
                <a href="/products">Upcoming IPOs</a>
              </li>
              <li>
                <a href="/pricing">Brokerage charges</a>
              </li>
              <li>
                <a href="/products">Market holidays</a>
              </li>
              <li>
                <a href="/products">Economic calendar</a>
              </li>
              <li>
                <a href="/products">Calculators</a>
              </li>
              <li>
                <a href="/products">Markets</a>
              </li>
              <li>
                <a href="/products">Sectors</a>
              </li>
              <li>
                <a href="/products">Gift Nifty</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
