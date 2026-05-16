import Checker from "../components/Home Components/Checker";
import FAQ from "../components/Home Components/FAQ";
import Features from "../components/Home Components/Features";
import Hero from "../components/Home Components/Hero";
import Pricing from "../components/Home Components/Pricing";
import Steps from "../components/Home Components/Steps";
import Templates from "../components/Home Components/Templates";

const Home = () => {
  return (
    <div className=''>
      <Hero />
      <Steps />
      <Checker />
      <Features />
      <Templates />
      <Pricing />
      <FAQ />
    </div>
  );
};

export default Home;
