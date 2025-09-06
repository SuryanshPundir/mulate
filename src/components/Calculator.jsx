import { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('');

  const appendToDisplay = (input) => {
    setDisplay(display + input);
  };

  const clearDisplay = () => {
    setDisplay('');
  };

  const deleteLast = () => {
    setDisplay(display.slice(0, -1));
  };

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch (error) {
      setDisplay('Error');
    }
  };

  return (
    <div className='bg-[#def9ff] w-64 h-84 rounded-2xl p-4'>
      <input className="bg-[#bef3ff] w-full text-right text-[#227d8d] p-2 text-xl rounded-xl mb-4" id='display' value={display} readOnly></input>
      <div className="grid grid-cols-4 grid-rows-5 gap-2">
        <button onClick={() => appendToDisplay('1')}>1</button> 
        <button onClick={clearDisplay}>clr</button> 
        <button onClick={() => appendToDisplay('%')}>%</button> 
        <button onClick={() => appendToDisplay('/')}>÷</button>
        <button onClick={() => appendToDisplay('7')}>7</button> 
        <button onClick={() => appendToDisplay('8')}>8</button> 
        <button onClick={() => appendToDisplay('9')}>9</button> 
        <button onClick={() => appendToDisplay('*')}>*</button>
        <button onClick={() => appendToDisplay('4')}>4</button> 
        <button onClick={() => appendToDisplay('5')}>5</button> 
        <button onClick={() => appendToDisplay('6')}>6</button> 
        <button onClick={() => appendToDisplay('-')}>-</button>
        <button onClick={() => appendToDisplay('1')}>1</button> 
        <button onClick={() => appendToDisplay('2')}>2</button> 
        <button onClick={() => appendToDisplay('3')}>3</button> 
        <button onClick={() => appendToDisplay('+')}>+</button>
        <button onClick={() => appendToDisplay('0')}>0</button> 
        <button onClick={() => appendToDisplay('.')}>.</button> 
        <button onClick={deleteLast}>del</button> 
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default Calculator;
