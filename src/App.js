import Virtualization from "./components/Virtualization";
import "./styles.css";
import { useState } from "react";

export default function App() {
  const [items, setItems] = useState(10000);

  const list = Array.from({ length: items }, (_, i) => i + 1);

  return (
    <div className="App">
      <h1>Virtualization List</h1>
      <input
        value={items}
        onChange={(e) => setItems(e.target.value)}
        placeholder="Enter total Items"
        label="Input for Adding total Items"
        className="input"
      />
      <Virtualization list={list} height={300} width={200} itemHeight={35} />
    </div>
  );
}
