import React from "react";
import Hero from "./Hero";
import Navbar from "../Navbar";
import Footer from "../Footer";
import LeftSec from "./LeftSec";
import RightSec from "./RightSec";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <LeftSec />
      <RightSec />
      <Universe />
      <Footer />
    </>
  );
}

export default ProductPage;
