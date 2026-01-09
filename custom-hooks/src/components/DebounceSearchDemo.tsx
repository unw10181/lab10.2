import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";
import "../styles/styles.css";

const DebounceSearchDemo = () => {
  const DebounceSearchDemo = () => {
    const [search, setSearch] = useState("");
    const [delay, setDelay] = useState(500);

    const debouncedSearch = useDebounce(search, delay);

    useEffect(() => {
      if (debouncedSearch) {
        console.log(`Searching for: ${debouncedSearch}`);
      }
    }, [debouncedSearch]);

    return (
      <div className="demo-container">
        <h2>Debounce Search Demo</h2>

        <label>
          Debounce Delay (ms):
          <input
            type="number"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
          />
        </label>

        <input
          type="text"
          placeholder="Type to search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <p>
          <strong>Current Input:</strong> {search}
        </p>

        <p>
          <strong>Debounced Value:</strong> {debouncedSearch}
        </p>

        <p className="results">
          {debouncedSearch
            ? "Simulated Search Results..."
            : "Type to see results."}
        </p>
      </div>
    );
  };
};
export default DebounceSearchDemo;
