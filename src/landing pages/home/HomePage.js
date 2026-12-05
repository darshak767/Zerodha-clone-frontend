import Hero from './Hero';
import Awards from './Awards';
import Pricing from './Pricing';
import States from './States';
import Education from './Education';

import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';


function HomePage() {
  return ( 
    <>
      <Navbar />
      <Hero />
      <Awards />
      <States />
      <Pricing />
      <Education />
      <OpenAccount />
      <Footer />
    </>
   );
}

export default HomePage;