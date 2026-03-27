import React, { useState } from "react";

function CompoundInterest() {
  const [p, setP] = useState("");
  const [r, setR] = useState("");
  const [n, setN] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const A = p * Math.pow(1 + r / 100, n);
    setResult(A.toFixed(2));
  };

  return (
    <div className="container" style={{ margin: "80px auto" }}>
      <h2>Tính lãi kép</h2>

      <input placeholder="Tiền gốc" onChange={(e) => setP(e.target.value)} />
      <input
        placeholder="Lãi suất (%)"
        onChange={(e) => setR(e.target.value)}
      />
      <input placeholder="Số năm" onChange={(e) => setN(e.target.value)} />

      <button onClick={calculate}>Tính</button>

      {result && <div className="result">Kết quả: {result}</div>}
    </div>
  );
}

export default CompoundInterest;
