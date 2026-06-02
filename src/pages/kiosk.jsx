import { colors } from "../theme/color";

export default function Kiosk() {
  return (
   <div style={styles.container}>
      <h1 style={styles.title}>LIBRARY ATTENDANCE</h1>
      <p style={styles.subtitle}>Tap your RFID card</p>

      <div style={styles.card}>
        RFID READY
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: colors.background,
    color: colors.text,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial"
  },
  title: {
    fontSize: "48px",
    color: colors.primary,
    marginBottom: "10px"
  },
  subtitle: {
    fontSize: "20px",
    color: colors.muted
  },
  card: {
    marginTop: "30px",
    padding: "30px 60px",
    background: colors.card,
    border: `2px solid ${colors.primary}`,
    borderRadius: "12px",
    fontSize: "24px"
  }
};