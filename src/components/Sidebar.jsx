import { useState } from "react";

export default function Sidebar({ onGenerate, onStart, isSorting }) {
  const [algorithm, setAlgorithm] = useState("bubble");
  const [size, setSize] = useState(20);
  const [speed, setSpeed] = useState(200);
  const [arrayType, setArrayType] = useState("random");
  const [customArray, setCustomArray] = useState("");
  const [order, setOrder] = useState("asc");
  const [target, setTarget] = useState("");

  return (
    <aside className="sidebar">
      <div className="controls">

        {/* Algorithm Select */}
        <div className="control-group">
          <label>Algorithm:</label>
          <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
            <option value="bubble">Bubble Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="merge">Merge Sort</option>
            <option value="quick">Quick Sort</option>
            <option value="linear">Linear Search</option>
            <option value="binary">Binary Search</option>
          </select>
        </div>

        {/* Array Size */}
        <div className="control-group">
          <label>Array Size:</label>
          <input type="range" min="5" max="60" value={size} onChange={(e) => setSize(Number(e.target.value))} />
        </div>

        {/* Speed */}
        <div className="control-group">
          <label>Speed:</label>
          <input type="range" min="50" max="1000" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
        </div>

        {/* Array Type */}
        <div className="control-group">
          <label>Array Type:</label>
          <select value={arrayType} onChange={(e) => setArrayType(e.target.value)}>
            <option value="random">Random</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {/* Custom Array Input */}
        <div className="control-group">
          <label>Custom Array (comma separated):</label>
          <input
            type="text"
            value={customArray}
            disabled={arrayType !== "custom"}
            onChange={(e) => setCustomArray(e.target.value)}
            placeholder="e.g. 10,5,3,8"
          />
        </div>

        {/* Search Target (only for searching algorithms) */}
        {(algorithm === "linear" || algorithm === "binary") && (
          <div className="control-group">
            <label>Search Target:</label>
            <input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
          </div>
        )}

        {/* Order */}
        {(algorithm !== "linear" && algorithm !== "binary") && (
          <div className="control-group">
            <label>Order:</label>
            {/* <select value={order} onChange={(e) => setOrder(e.target.value)}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select> */}

              <select value={order} onChange={(e) => setOrder(e.target.value)}>
  <option value="asc">Ascending</option>
  <option value="desc">Descending</option>
</select>


          </div>
        )}

        {/* Buttons */}
        <div className="buttons">
          <button
            onClick={() => onGenerate({ size, arrayType, customArray })}
            disabled={isSorting}
          >
            🔄 Generate Array
          </button>
          <button
            onClick={() => onStart({ algorithm, speed, order, target })}
            disabled={isSorting}
          >
            ▶ Start
          </button>
        </div>
      </div>
    </aside>
  );
}
