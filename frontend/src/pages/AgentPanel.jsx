export default function AgentPanel() {
  return (
    <section className="card">
      <h1>Agent Panel</h1>
      <p className="muted">
        Delivery agent workspace for advancing parcel statuses (booked → in-transit →
        out-for-delivery → delivered) and toggling operational hubs.
      </p>
      <div className="placeholder-box">
        Status update controls placeholder — restricted to authenticated users with role{' '}
        <code>agent</code>.
      </div>
    </section>
  );
}
