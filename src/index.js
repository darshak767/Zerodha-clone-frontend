import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './landing pages/home/HomePage';
import AboutPage from './landing pages/about/AboutPage';
import ProductPage from './landing pages/products/ProductPage';
import PricingPage from './landing pages/pricing/PricingPage';
import SupportPage from './landing pages/support/SupportPage';
import Signup from './landing pages/signup/Signup';

const root = ReactDOM.createRoot(document.getElementById('root'));
const pages = {
  '/': HomePage,
  '/about': AboutPage,
  '/products': ProductPage,
  '/pricing': PricingPage,
  '/support': SupportPage,
  '/signup': Signup,
};
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
const Page = pages[currentPath] || HomePage;

root.render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
