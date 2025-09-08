import logo from "./logo.svg";
import "./App.css";
import React from "react";
import useCounterStore from "./zustand/store";

function App() {
  const { count, increase, decrease, reset } = useCounterStore();
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter dengan Zustand</h1>
      <h2>{count}</h2>
      <button onClick={increase}>Tambah</button>
      <button onClick={decrease}>Kurang</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
