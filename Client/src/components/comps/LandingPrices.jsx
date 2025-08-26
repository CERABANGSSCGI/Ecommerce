import "../styles/LandingPrices.css";
import GreenButton from "../units/GreenButton";

const LandingPrices = () => {
  return (
    <div id="landing-prices-bg" className="d-flex flex-row mb-5">
      <a href="/Products" className="prices-left-bg">
        <img src="/cold.jpg" alt="" />
      </a>
      <a href="/Products" className="prices-right-bg">
        <img src="/hot.jpg" alt="" />
      </a>
    </div>
  );
};

export default LandingPrices;
