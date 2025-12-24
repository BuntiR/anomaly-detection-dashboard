import Navbar from "./Navbar";

export default function Dashboard() {
  return (
    <>
      <Navbar />

      <div style={styles.wrapper}>
        <div style={styles.header}>
          <h2>Anomaly Detection </h2>
          <p style={{ color: "#9ca3af" }}>
            Live monitoring and threat analysis
          </p>
        </div>

        <div style={styles.grid}>
          <div style={styles.left}>
            <div style={styles.card}>
              <h4>System Overview</h4>
              <p>Active Cameras: 6</p>
              <p>Status: Online</p>
            </div>

            <div style={{ ...styles.card,flex: 1}}>
              <h4 style={{ marginBottom: "16px" }}>Weapons Detected</h4>

              <div style={styles.weaponItem}>
                <div>
                  <strong>Firearm Detected</strong>
                  <p style={styles.mutedText}>Camera 03 – Main Entrance</p>
                  <p style={styles.mutedText}>11:42 AM</p>
                </div>
                <span style={styles.criticalBadge}>CRITICAL</span>

                
                  <div>
                    <strong>Knife Detected</strong>
                    <p style={styles.mutedText}>Camera 03 – Parking Area</p>
                    <p style={styles.mutedText}>11:38 AM</p>
                  </div>
                  <span style={styles.highBadge}>HIGH</span>
                
              </div>
            </div>
          </div>

          <div style={styles.right}>
            <div style={styles.feedCard}>
              <div style={styles.feedHeader}>
                <span>Camera 03 – Main Entrance</span>
                <span style={styles.liveBadge}>LIVE</span>
              </div>

              <div style={styles.feedScreen}>
                <div style={styles.detectionBox}>
                  <span style={styles.detectionLabel}>Weapon Detected</span>
                </div>
              </div>
            </div>

            <div style={styles.actionsCard}>
              <h4 style={{ marginBottom: "12px" }}>Quick Actions</h4>

              <div style={styles.actionsGrid}>
                <button style={styles.flagBtn}>Flag Incident</button>
                <button style={styles.alertBtn}>Alert Security</button>
                <button style={styles.reportBtn}>Send Report</button>
                <button style={styles.contactBtn}>Contact Team</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  wrapper: {
    padding: "16px",
  },
  header: {
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 2fr)",
    gap: "16px",
    alignItems: "stretch",
  },

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    height: "100%",
    width: "100%",
  },
  right: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  card: {
    background: "#111827",
    border: "1px solid #1f2933",
    borderRadius: "8px",
    minHeight: "160px",
    padding: "16px",
    color: "#9ca3af",
    maxHeight: "300px",
    overflowY: "auto",
  },

  feedCard: {
    background: "#020617",
    border: "1px solid #1f2933",
    borderRadius: "8px",
    padding: "12px",
    width: "100%",
    overflow:"hidden",
  },

  feedScreen: {
  background: "#000",
  width: "100%",
  aspectRatio: "16 / 9",     
  borderRadius: "6px",
  position: "relative",
  overflow: "hidden",
},
  feedHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
    fontSize: "14px",
  },

  liveBadge: {
    background: "#dc2626",
    color: "#fff",
    padding: "2px 8px",
    borderRadius: "4px",
    fontSize: "12px",
  },
  detectionBox: {
    position: "absolute",
    top: "100px",
    left: "140px",
    width: "80px",
    height: "140px",
    border: "2px solid #ef4444",
  },

  detectionLabel: {
    position: "absolute",
    top: "-22px",
    left: "0",
    background: "#ef4444",
    color: "#fff",
    padding: "2px 6px",
    fontSize: "12px",
  },
  feedScreen: {
    background: "#000",
    height: "280px",
    width: "750px",
    borderRadius: "6px",
    position: "relative",
  },
  weaponItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "10px",
    border: "1px solid #1f2933",
    borderRadius: "6px",
    marginBottom: "10px",
  },

  criticalBadge: {
    background: "#dc2626",
    color: "#fff",
    fontSize: "12px",
    padding: "4px 8px",
    borderRadius: "4px",
  },

  mutedText: {
    fontSize: "12px",
    color: "#9ca3af",
  },
  highBadge: {
    background: "#f59e0b",
    color: "#000",
    fontSize: "12px",
    padding: "4px 8px",
    borderRadius: "4px",
  },
  actionsCard: {
    background: "#111827",
    border: "1px solid #1f2933",
    borderRadius: "8px",
    padding: "16px",
    marginTop: "16px",
  },

  actionsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },

  flagBtn: {
    background: "#7f1d1d",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  alertBtn: {
    background: "#9a3412",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  reportBtn: {
    background: "#1e3a8a",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  contactBtn: {
    background: "#4c1d95",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
