import React, { useState } from "react";
import Visualizer from "./components/Visualizer";

function App() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubble");

  return (
    <div>
      <div style={styles.navbar}>
        <h2 style={styles.logo}>AlgoMentor</h2>
        <select
          style={styles.select}
          value={selectedAlgorithm}
          onChange={(e) => setSelectedAlgorithm(e.target.value)}
        >
          <option value="bubble">Bubble Sort</option>
          <option value="merge">Merge Sort</option>
        </select>
      </div>
      <Visualizer algorithm={selectedAlgorithm} />
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0077b6",
    color: "#fff",
    padding: "10px 20px",
  },
  logo: {
    margin: 0,
    fontSize: "1.5rem",
  },
  select: {
    padding: "8px 12px",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "none",
  },
};

export default App;
