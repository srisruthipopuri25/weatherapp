export default function Search({ handleSearch, city, setCity }) {
  return (
    <form onSubmit={handleSearch} style={styles.form}>
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        Search
      </button>
    </form>
  );
}
const styles = {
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
};
