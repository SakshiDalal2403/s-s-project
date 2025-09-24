// import React from "react";

// export default function Visualizer({ array }) {
//   return (
//     <main className="visualizer" id="visualizer">
//       {array.map((value, idx) => (
//         <div className="bar-container" key={idx}>
//           <span className="bar-label">{value}</span>
//           <div
//             className="bar"
//             style={{
//               height: `${value}px`,
//               width: `${Math.floor(600 / array.length)}px`,
//               backgroundColor: "turquoise", // Default color, App.jsx handles dynamic colors
//               transition: "all 0.3s ease", // Smooth animation
//             }}
//           ></div>
//         </div>
//       ))}
//     </main>
//   );
// }


export default function Visualizer({ array, colors }) {
  return (
    <main className="visualizer" id="visualizer">
      {array.map((value, idx) => (
        <div className="bar-container" key={idx}>
          <span className="bar-label">{value}</span>
          <div
            className="bar"
            style={{
              height: `${value}px`,
              width: `${Math.floor(600 / array.length)}px`,
              backgroundColor: colors[idx] || "turquoise", // use colors
              transition: "all 0.3s ease",
            }}
          ></div>
        </div>
      ))}
    </main>
  );
}
