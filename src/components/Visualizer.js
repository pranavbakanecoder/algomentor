import React, { useEffect, useRef, useState } from "react";
import { bubbleSort } from "../algorithms/bubbleSort";
import { mergeSort } from "../algorithms/mergeSort";
import { quickSort } from "../algorithms/quickSort";
import { heapSort } from "../algorithms/heapSort";
import { selectionSort } from "../algorithms/selectionSort";
import { insertionSort } from "../algorithms/insertionSort";
import { introSort } from "../algorithms/introSort";
import { radixSort } from "../algorithms/radixSort";



const sortingAlgorithms = {
  bubble: bubbleSort,
  merge: mergeSort,
  quick: quickSort,
  selection: selectionSort,
  insertion: insertionSort,
  heap: heapSort,
  intro: introSort,
  radix: radixSort,
};



const Visualizer = () => {
  const [array, setArray] = useState([]);
  const [currentIndices, setCurrentIndices] = useState([]);
  const [algorithm, setAlgorithm] = useState("bubble");
  const [speed, setSpeed] = useState(50);
  const generatorRef = useRef(null);
  const intervalRef = useRef(null);

  const generateArray = () => {
    const newArray = Array.from({ length: 50 }, () =>
      Math.floor(Math.random() * 100) + 5
    );
    setArray(newArray);
    setCurrentIndices([]);
    generatorRef.current = null;
    clearInterval(intervalRef.current);
  };

  const startSorting = () => {
    const selectedAlgorithm = sortingAlgorithms[algorithm];
    if (selectedAlgorithm) {
      generatorRef.current = selectedAlgorithm([...array]);
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        const { value, done } = generatorRef.current.next();
        if (done) {
          clearInterval(intervalRef.current);
          setCurrentIndices([]);
        } else {
          setArray(value.array);
          setCurrentIndices(value.indices);
        }
      }, speed);
    }
  };

  useEffect(() => {
    generateArray();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>AlgoMentor Sorting Visualizer</h1>

      {/* Controls */}
      <div style={styles.controls}>
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          style={styles.select}
        >
          <option value="bubble">Bubble Sort</option>
          <option value="merge">Merge Sort</option>
          <option value="quick">Quick Sort</option>
          <option value="heap">Heap Sort</option>
          <option value="selection">Selection Sort</option>
          <option value="insertion">Insertion Sort</option>
          <option value="intro">Intro Sort</option>
          <option value="radix">Radix Sort</option>

        </select>

        <button onClick={generateArray} style={styles.button}>
          Shuffle Array
        </button>
        <button onClick={startSorting} style={styles.button}>
          Start
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label>Speed:</label>
          <input
            type="range"
            min="10"
            max="1000"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Bars */}
      <div style={styles.barContainer}>
        {array.map((value, index) => (
          <div
            key={index}
            style={{
              ...styles.bar,
              height: `${value * 4}px`,
              backgroundColor: currentIndices.includes(index)
                ? "#e63946"
                : "#0077b6",
            }}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f1f1f1",
    padding: "20px",
    boxSizing: "border-box",
    fontFamily: "Segoe UI, sans-serif",
  },
  title: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "2.5rem",
    color: "#222",
    marginBottom: "30px",
  },
  controls: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "20px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  select: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#0077b6",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  barContainer: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: "4px",
    height: "70vh",
    padding: "0 10px",
  },
  bar: {
    width: "10px",
    borderRadius: "4px 4px 0 0",
    transition: "height 0.3s, background-color 0.2s",
  },
};

export default Visualizer;
