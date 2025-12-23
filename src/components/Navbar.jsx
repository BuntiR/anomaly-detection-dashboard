export default function Navbar() {
  return (
    <div style={styles.nav}>
      <h3>Anomaly Detection Dashboard UI</h3>
    </div>
  );
}

const styles = {
  nav: {
    height: "56px",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #1f2933",
  },
};
