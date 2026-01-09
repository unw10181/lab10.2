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
    
  );
};
export default DebounceSearchDemo;
