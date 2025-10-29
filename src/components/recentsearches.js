// components/RecentSearches.js
import React, { useEffect } from "react";

function RecentSearches({ recentSearches, setRecentSearches, onSelectRecent }) {
  // Load saved cities from localStorage when component mounts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recentCities")) || [];
    setRecentSearches(saved);
  }, [setRecentSearches]);

  // Handle clicking a recent search
  const handleClick = (cityObj) => {
    onSelectRecent(cityObj);
  };

  if (!recentSearches || recentSearches.length === 0) return null;

  return (
    <div style={styles.recentBox}>
      <h3>Recent Searches</h3>
      <ul style={styles.recentList}>
        {recentSearches.map((c) => (
          <li
            key={`${c.name}-${c.latitude}`}
            style={styles.recentItem}
            onClick={() => handleClick(c)}
          >
            {c.name}, {c.country}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  recentBox: {
    background: "#f1f1f1",
    borderRadius: "8px",
    padding: "10px",
    marginBottom: "15px",
  },
  recentList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  recentItem: {
    cursor: "pointer",
    padding: "5px",
    borderBottom: "1px solid #ddd",
  },
};

export default RecentSearches;
