export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #064e3b, #991b1b)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Arial, sans-serif",
      color: "white",
      textAlign: "center"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.3)",
        borderRadius: "24px",
        padding: "40px 24px",
        maxWidth: "480px",
        width: "100%"
      }}>
        <div style={{ fontSize: "55px" }}>🎄🎁</div>
        <h1 style={{ fontSize: "32px" }}>
          Marcon’s Christmas Cash Giveaway 2026
        </h1>
        <h2 style={{ color: "#fde68a" }}>
          A Special Gift from Marcon!
        </h2>
        <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
          Christmas is the season of giving!
          Get ready for a special cash gift.
        </p>
        <div style={{
          background: "rgba(0,0,0,0.2)",
          borderRadius: "16px",
          padding: "18px",
          marginTop: "24px"
        }}>
          <h2>🎅 10 Lucky Recipients</h2>
          <p>₱50 • ₱100 • ₱200 • ₱500</p>
        </div>
        <p style={{ marginTop: "25px", color: "#fde68a" }}>
          A little surprise is on the way. ❤️
        </p>
      </div>
    </main>
  );
}
