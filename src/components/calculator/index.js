import React, { useState } from "react";
import "./index.css";

export default function Calculator() {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState(null);
  const [totalOperations, setTotalOperations] = useState(0);

  const calculateResult = (num1, num2, op) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    
    switch(op) {
      case '+':
        return n1 + n2;
      case '-':
        return n1 - n2;
      case '*':
        return n1 * n2;
      case '/':
        return n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
      default:
        return null;
    }
  };

  const handleOperatorClick = (op) => {
    if (input1 && input2) {
      setOperator(op);
      setResult(calculateResult(input1, input2, op));
      setTotalOperations(prev => prev + 1);
    } else {
      setOperator(op);
    }
  };

  const handleReset = () => {
    setInput1("");
    setInput2("");
    setOperator("+");
    setResult(null);
  };

  return (
    <div className="layout-column align-items-center">
      <div data-testid="total-operations" className="pt-50 total-operations">
        Total operations performed: {totalOperations}
      </div>
      <div className="card">
        <section className="card-text">
          <div className="layout-row justify-content-around align-items-center mt-40">
            <input 
              type="number" 
              className="ml-3 mr-3" 
              data-testid="app-input1" 
              autoComplete="off" 
              placeholder="Eg: 1"
              value={input1}
              onChange={(e) => {
                setInput1(e.target.value);
                if (operator && input2) {
                  setResult(calculateResult(e.target.value, input2, operator));
                }
              }}
            />
            <label className="ml-2 mr-2 symbol text-center" data-testid="selected-operator">
              {operator}
            </label>
            <input 
              type="number" 
              data-testid="app-input2" 
              autoComplete="off" 
              className="ml-3 mr-3"
              placeholder="Eg: 2"
              value={input2}
              onChange={(e) => {
                setInput2(e.target.value);
                if (operator && input1) {
                  setResult(calculateResult(input1, e.target.value, operator));
                }
              }}
            />
          </div>

          <div className="layout-row justify-content-around mt-30">
            <button 
              className="operationFont" 
              type="button" 
              data-testid="addButton"
              onClick={() => handleOperatorClick('+')}
            >+</button>
            <button 
              className="operationFont" 
              type="button" 
              data-testid="subtractButton"
              onClick={() => handleOperatorClick('-')}
            >-</button>
            <button 
              className="operationFont" 
              type="button" 
              data-testid="multiplyButton"
              onClick={() => handleOperatorClick('*')}
            >*</button>
            <button 
              className="operationFont" 
              type="button" 
              data-testid="divideButton"
              onClick={() => handleOperatorClick('/')}
            >/</button>
          </div>

          <div className="layout-row justify-content-between align-items-center mt-30">
            <button 
              type="button" 
              data-testid="resetButton" 
              className="outline danger"
              onClick={handleReset}
            >Reset</button>
            {operator && result !== null && (
              <div className="layout-row justify-content-center align-items-center result-container">
                <div data-testid="result" className="result-value ma-0 slide-up-fade-in">
                  Result: {result}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
