import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Visualizer from "./components/Visualizer.jsx";
import Footer from "./components/Footer.jsx";


export default function App() {
  const [array, setArray] = useState([]);
  const [colors, setColors] = useState([]); // For highlighting
  const [isSorting, setIsSorting] = useState(false);

  // ----------------- Generate Array -----------------
  const generateArray = ({ size = 20, arrayType = "random", customArray = "" }) => {
    let newArray = [];
    if (arrayType === "custom" && customArray.trim() !== "") {
      newArray = customArray
        .split(",")
        .map((n) => parseInt(n.trim()))
        .filter((n) => !isNaN(n));
    } else {
      for (let i = 0; i < size; i++) newArray.push(Math.floor(Math.random() * 300) + 10);
    }
    setArray(newArray);
    setColors(Array(newArray.length).fill("turquoise")); // initialize colors
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // ----------------- Sorting Algorithms -----------------
  const bubbleSort = async (speed, order) => {
    setIsSorting(true);
    let arr = [...array];
    let arrColors = Array(arr.length).fill("turquoise");

    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        arrColors[j] = "yellow";
        arrColors[j + 1] = "yellow";
        setColors([...arrColors]);
        await sleep(speed);

        let condition = order === "asc" ? arr[j] > arr[j + 1] : arr[j] < arr[j + 1];
        if (condition) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        arrColors[j] = "turquoise";
        arrColors[j + 1] = "turquoise";
        setArray([...arr]);
        setColors([...arrColors]);
        await sleep(speed);
      }
    }

    setIsSorting(false);
  };

  const insertionSort = async (speed, order) => {
    setIsSorting(true);
    let arr = [...array];
    let arrColors = Array(arr.length).fill("turquoise");

    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      arrColors[i] = "yellow";
      setColors([...arrColors]);
      await sleep(speed);

      while (j >= 0 && (order === "asc" ? arr[j] > key : arr[j] < key)) {
        arr[j + 1] = arr[j];
        arrColors[j] = "yellow";
        setArray([...arr]);
        setColors([...arrColors]);
        await sleep(speed);
        arrColors[j] = "turquoise";
        j--;
      }

      arr[j + 1] = key;
      setArray([...arr]);
      await sleep(speed);
    }

    setIsSorting(false);
  };

  const selectionSort = async (speed, order) => {
    setIsSorting(true);
    let arr = [...array];
    let arrColors = Array(arr.length).fill("turquoise");

    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      arrColors[i] = "yellow";

      for (let j = i + 1; j < arr.length; j++) {
        arrColors[j] = "red";
        setColors([...arrColors]);
        await sleep(speed);

        if (order === "asc" ? arr[j] < arr[minIdx] : arr[j] > arr[minIdx]) minIdx = j;

        arrColors[j] = "turquoise";
      }

      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      setArray([...arr]);
      arrColors[i] = "turquoise";
      setColors([...arrColors]);
      await sleep(speed);
    }

    setIsSorting(false);
  };

  const mergeSort = async (speed) => {
    setIsSorting(true);
    let arr = [...array];
    let arrColors = Array(arr.length).fill("turquoise");

    const merge = async (left, right, start) => {
      let result = [];
      let i = 0,
        j = 0;

      while (i < left.length && j < right.length) {
        arrColors[start + result.length] = "yellow";
        setColors([...arrColors]);
        await sleep(speed);

        if (left[i] <= right[j]) {
          result.push(left[i]);
          arr[start + result.length - 1] = left[i];
          i++;
        } else {
          result.push(right[j]);
          arr[start + result.length - 1] = right[j];
          j++;
        }

        arrColors[start + result.length - 1] = "turquoise";
        setArray([...arr]);
        setColors([...arrColors]);
        await sleep(speed);
      }

      while (i < left.length) {
        result.push(left[i]);
        arr[start + result.length - 1] = left[i];
        i++;
        setArray([...arr]);
        await sleep(speed);
      }

      while (j < right.length) {
        result.push(right[j]);
        arr[start + result.length - 1] = right[j];
        j++;
        setArray([...arr]);
        await sleep(speed);
      }

      return result;
    };

    const mergeSortRec = async (arrSlice, start) => {
      if (arrSlice.length <= 1) return arrSlice;
      const mid = Math.floor(arrSlice.length / 2);
      const left = await mergeSortRec(arrSlice.slice(0, mid), start);
      const right = await mergeSortRec(arrSlice.slice(mid), start + mid);
      return await merge(left, right, start);
    };

    arr = await mergeSortRec(arr, 0);
    setArray(arr);
    setIsSorting(false);
  };

  const quickSort = async (speed) => {
    setIsSorting(true);
    let arr = [...array];
    let arrColors = Array(arr.length).fill("turquoise");

    const partition = async (arr, low, high) => {
      let pivot = arr[high];
      arrColors[high] = "red";
      setColors([...arrColors]);
      await sleep(speed);

      let i = low - 1;
      for (let j = low; j < high; j++) {
        arrColors[j] = "yellow";
        setColors([...arrColors]);
        await sleep(speed);

        if (arr[j] <= pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
          setColors([...arrColors]);
          await sleep(speed);
        }

        arrColors[j] = "turquoise";
      }

      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      arrColors[high] = "turquoise";
      setArray([...arr]);
      setColors([...arrColors]);
      await sleep(speed);

      return i + 1;
    };

    const quickSortRec = async (arr, low, high) => {
      if (low < high) {
        let pi = await partition(arr, low, high);
        await quickSortRec(arr, low, pi - 1);
        await quickSortRec(arr, pi + 1, high);
      }
    };

    await quickSortRec(arr, 0, arr.length - 1);
    setArray(arr);
    setIsSorting(false);
  };

  // ----------------- Searching Algorithms -----------------
 // ----------------- Searching Algorithms -----------------
const linearSearch = async (speed, target) => {
  setIsSorting(true);
  let arrColors = Array(array.length).fill("turquoise");
  let found = false;

  for (let i = 0; i < array.length; i++) {
    arrColors[i] = "yellow";
    setColors([...arrColors]);
    await sleep(speed);

    if (array[i] === target) {
      arrColors[i] = "green";
      setColors([...arrColors]);
      found = true;
      alert(`Target found at index: ${i}`);
      break;
    } else {
      arrColors[i] = "red";
      setColors([...arrColors]);
    }
  }

  if (!found) {
    alert("Target not found");
  }

  setIsSorting(false);
};

const binarySearch = async (speed, target) => {
  setIsSorting(true);
  let arr = [...array].sort((a, b) => a - b);
  let arrColors = Array(arr.length).fill("turquoise");

  let l = 0, r = arr.length - 1;
  let found = false;

  while (l <= r) {
    let mid = Math.floor((l + r) / 2);
    arrColors[mid] = "yellow";
    setColors([...arrColors]);
    await sleep(speed);

    if (arr[mid] === target) {
      arrColors[mid] = "green"; // Target found
      found = true;
      setColors([...arrColors]);
      alert(`Target found at index: ${mid}`);
      break;
    } else if (arr[mid] < target) {
      arrColors[mid] = "red";
      l = mid + 1;
    } else {
      arrColors[mid] = "red";
      r = mid - 1;
    }
    setColors([...arrColors]);
  }

  if (!found) {
    alert("Target not found");
  }

  // Reset non-target colors to turquoise after search
  arrColors = arrColors.map((color) => (color === "green" ? "green" : "turquoise"));
  setColors([...arrColors]);
  setIsSorting(false);
};



  // ----------------- Start Algorithm -----------------
  const startAlgorithm = ({ algorithm, speed, order, target }) => {
    switch (algorithm) {
      case "bubble":
        bubbleSort(speed, order);
        break;
      case "insertion":
        insertionSort(speed, order);
        break;
      case "selection":
        selectionSort(speed, order);
        break;
      case "merge":
        mergeSort(speed);
        break;
      case "quick":
        quickSort(speed);
        break;
      case "linear":
        linearSearch(speed, target);
        break;
      case "binary":
        binarySearch(speed, target);
        break;
      default:
        alert("Algorithm not implemented yet!");
    }
  };

  // ----------------- Initial array -----------------
  useEffect(() => {
    generateArray({ size: 20 });
  }, []);

  return (
    <div className="container">
      <Header />
      <div className="main-content">
        <Sidebar onGenerate={generateArray} onStart={startAlgorithm} isSorting={isSorting} />
        <Visualizer array={array} colors={colors} />
      </div>
      <Footer />
    </div>
  );
}
