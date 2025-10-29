export default function citiesdisplay({ searchResults, handleSelectCity }) {
  return (
    <div style={styles.listBox}>
      <h3>Select a location:</h3>
      <ul style={styles.list}>
        {searchResults.map((loc, index) => (
          <li
            key={index}
            style={styles.listItem}
            onClick={() => handleSelectCity(loc)}
          >
            {loc.name}, {loc.country}
            {loc.admin1 ? ` (${loc.admin1})` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    textAlign: "center",
    maxWidth: "600px",
    margin: "auto",
  },
  title: { marginBottom: "10px" },
  form: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    width: "70%",
    fontSize: "16px",
  },
  button: {
    padding: "8px 12px",
    marginLeft: "8px",
    cursor: "pointer",
  },
  listBox: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    background: "#f9f9f9",
  },
  list: { listStyle: "none", padding: 0, margin: 0 },
  listItem: {
    padding: "6px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    textAlign: "left",
    marginTop: "20px",
  },
};
