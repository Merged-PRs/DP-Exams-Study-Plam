export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        textAlign: 'center',
        background: 'var(--background)',
        color: 'var(--text)',
      }}
    >
      <div style={{ maxWidth: 460 }}>
        <div className="eyebrow">MERIDIAN DATA ACADEMY</div>
        <h1 className="title" style={{ marginTop: 8 }}>
          Page not found
        </h1>
        <p className="subtitle">Return to the certification overview to select DP-700 or DP-800 and continue your study plan.</p>
        <a href="/" className="btn btn-primary" style={{ marginTop: 18 }}>
          Return to Certification Hub
        </a>
      </div>
    </main>
  );
}
