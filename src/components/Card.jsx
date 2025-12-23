export default function Card({ children }) {
  return (
    <div
      style={{
        background: "#111827",
        border: "1px solid #1f2933",
        borderRadius: "8px",
        padding: "16px",
        color: "#9ca3af",
        minHeight: "160px",
      }}
    >
      {children}
    </div>
  );
}
