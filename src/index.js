import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import HomePage from './landing pages/home/HomePage';
import Signup from './landing pages/signup/Signup';
import Products from './landing pages/products/ProductPage';
import About from './landing pages/about/AboutPage';
import Pricing from './landing pages/pricing/PricingPage';
import SupportPage from './landing pages/support/SupportPage';

import Navbar from './landing pages/Navbar';
import Footer from './landing pages/Footer';
import NotFound from './landing pages/NotFound';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
 <BrowserRouter>
 <Navbar />
   <Routes>
     <Route path="/" element={<HomePage />} />
     <Route path="/signup" element={<Signup />} />
     <Route path="/products" element={<Products />} />
     <Route path="/about" element={<About />} />
     <Route path="/pricing" element={<Pricing />} />
     <Route path="/support" element={<SupportPage />} />
     <Route path="*" element={<NotFound />} />
   </Routes>  
   <Footer/>
 </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
