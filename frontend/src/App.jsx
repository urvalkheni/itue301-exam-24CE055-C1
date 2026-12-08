export default function App() {
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

  return (
    <main style={{ maxWidth: 720, margin: '2rem auto', fontFamily: 'system-ui, sans-serif', padding: '0 1rem' }}>
      <h1>SwiftParcel</h1>
      <p>Courier Booking &amp; Tracking System (ITUE301 Set A — 24CE055)</p>
      <p>
        Configured API Base URL: <code>{apiUrl}</code>
      </p>
    </main>
  );
}
