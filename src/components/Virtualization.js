import { useState } from "react";

function Virtualization({ list, height, width, itemHeight }) {
  const [indices, setIndices] = useState([0, Math.floor(height / itemHeight)]);

  const visibleList = list.slice(indices[0], indices[1] + 1);
  const handleScroll = (e) => {
    const scrollTop = e.target.scrollTop;

    const newStartIndex = Math.floor(scrollTop / itemHeight);
    const newEndIndex = newStartIndex + Math.floor(height / itemHeight);
    setIndices([newStartIndex, newEndIndex]);
  };
  return (
    <div
      onScroll={handleScroll}
      className="container"
      style={{
        height: height,
        width: width,
        margin: "auto",
        border: "2px solid black",
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: list.length * itemHeight,
          position: "relative",
        }}
      >
        {visibleList.map((row, i) => (
          <div
            key={i}
            style={{
              height: itemHeight,
              borderTop: "2px solid grey",
              backgroundColor: "pink",
              position: "absolute",
              width: "100%",
              top: (indices[0] + i) * itemHeight,
            }}
          >
            Item -- {row}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Virtualization;
