import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          padding: "15px 50px", 
          background: "#1a1a1a", 
          color: "white",
          alignItems: "center"
        }}>
          <h2 style={{ margin: 0, color: "#00d1b2" }}>NexusDash</h2>
          <div style={{ display: "flex", gap: "20px" }}>
            <a href="/dashboard" style={{ color: "white", textDecoration: "none" }}>Dashboard</a>
            <a href="/login" style={{ color: "white", textDecoration: "none" }}>Login</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}