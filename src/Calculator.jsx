import React, { useState } from 'react';

const Calculator = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_BASE = "https://api.mathjs.org/v4/";

  const calculate = async () => {
    if (num1 === "" || num2 === "") {
      return setResult("Please enter both numbers");
    }

    const a = Number(num1);
    const b = Number(num2);

    let expr = "";
    switch (operation) {
      case "add":
        expr = `${a}+${b}`;
        break;
      case "subtract":
        expr = `${a}-${b}`;
        break;
      case "multiply":
        expr = `${a}*${b}`;
        break;
      case "divide":
        if (b === 0) {
          return setResult("Cannot divide by zero");
        }
        expr = `${a}/${b}`;
        break;
      default:
        expr = `${a}+${b}`;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}?expr=${encodeURIComponent(expr)}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.text(); 
      setResult(data);
    } catch (error) {
      setResult(error.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="calculator">
      <h2>Microservice Calculator</h2>
      <div className="in">
        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="add">➕ Add</option>
          <option value="subtract">➖ Subtract</option>
          <option value="multiply">✖ Multiply</option>
          <option value="divide">➗ Divide</option>
        </select>

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>
        <button onClick={calculate} disabled={loading}>
          {loading ? "Calculating..." : "Calculate"}
        </button>

        {result !== null && <h3>Result: {String(result)}</h3>}
      
    </div>
  );
};

export default Calculator;
