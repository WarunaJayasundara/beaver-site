import "../styles/ServicePages.css";

export default function Innovation() {
  return (
    <div className="service-page">

      <button className="back-btn" onClick={() => window.history.back()}>
        Back To The Page
      </button>

      <h1>R&D & Innovation</h1>

      <p className="subtitle">
        Turning bold ideas into groundbreaking solutions
        for a better tomorrow.
      </p>

      <h2>Divisions</h2>

      <div className="grid-2">

        <div>
          <h3>R&D Solutions</h3>
          <p>
            Pioneering research initiatives and custom development
            to address unique challenges.
          </p>
        </div>

        <div>
          <h3>Engineering Innovations</h3>
          <p>
            Creating advanced prototypes, designs, and systems
            to lead industry advancements.
          </p>
        </div>

      </div>

    </div>
  );
}
