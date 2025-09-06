import { useState } from 'react';
import LaptopFrame from './LaptopFrame';
import Weather from './Weather';
import cloudsun from '../assets/dcloudsun.svg';
import calculatorIcon from '../assets/icons8-calculator-50.png';
import Calculator from './Calculator';

const MyApps = () => {
  const [showCalculator, setShowCalculator] = useState(false);

  const handleCalculatorClick = () => {
    setShowCalculator(!showCalculator);
  };

  return (
    <LaptopFrame>
      <div className="icon-container">
        <img
          src={showCalculator ? cloudsun : calculatorIcon}
          alt="Calculator"
          className="calculator-icon"
          onClick={handleCalculatorClick}
          style={{ cursor: 'pointer', width: '50px', height: '50px', borderRadius: '10px' }}
        />
      </div>
      {showCalculator ? <Calculator /> : <Weather />}
    </LaptopFrame>
  );
};

export default MyApps;
