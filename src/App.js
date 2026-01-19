import React, { useState } from 'react';
import './App.css';

const Calculator = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === '=') {
      if (input === '') {
        setResult('Error');
      } else {
        try {
          // Evaluate the expression using Function constructor
          // This respects BODMAS/PEMDAS order of operations
          // eslint-disable-next-line no-new-func
          const evaluatedResult = Function('"use strict"; return (' + input + ')')();
          setResult(evaluatedResult);
        } catch (e) {
          setResult('Error');
        }
      }
    } else {
      setInput(input + value);
    }
  };

  return (
    <div className="calculator-container">
      <h1>React Calculator</h1>
      <div className="display-container">
        <input
          type="text"
          className="input-field"
          value={input}
          readOnly
        />
        <div className="result-display">{result}</div>
      </div>
      <div className="buttons-grid">
        <button onClick={() => handleButtonClick('7')}>7</button>
        <button onClick={() => handleButtonClick('8')}>8</button>
        <button onClick={() => handleButtonClick('9')}>9</button>
        <button onClick={() => handleButtonClick('+')}>+</button>

        <button onClick={() => handleButtonClick('4')}>4</button>
        <button onClick={() => handleButtonClick('5')}>5</button>
        <button onClick={() => handleButtonClick('6')}>6</button>
        <button onClick={() => handleButtonClick('-')}>-</button>

        <button onClick={() => handleButtonClick('1')}>1</button>
        <button onClick={() => handleButtonClick('2')}>2</button>
        <button onClick={() => handleButtonClick('3')}>3</button>
        <button onClick={() => handleButtonClick('*')}>*</button>

        <button onClick={() => handleButtonClick('C')}>C</button>
        <button onClick={() => handleButtonClick('0')}>0</button>
        <button onClick={() => handleButtonClick('=')}>=</button>
        <button onClick={() => handleButtonClick('/')}>/</button>
      </div>
    </div>
  );
};

export default Calculator;
