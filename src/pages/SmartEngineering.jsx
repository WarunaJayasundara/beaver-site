import "../styles/ServicePages.css";

export default function SmartEngineering() {
  return (
    <div className="service-page">

      <button className="back-btn" onClick={() => window.history.back()}>
        Back To The Page
      </button>

      <h1>Smart Engineering & Automation</h1>

      <p className="subtitle">
        Revolutionizing operations with intelligent solutions
        and advanced automation.
      </p>

      <h2>Divisions</h2>

      <div className="grid-2">

        <div>
          <h3>Automation Solutions</h3>
          <p>
            Streamlining workflows with tailored automation systems to
            boost efficiency.
          </p>
        </div>

        <div>
          <h3>IoT Solutions</h3>
          <p>
            Harnessing the power of connectivity with smart IoT
            integrations for homes and industries.
          </p>
        </div>

        <div>
          <h3>Engineering Smart Solutions</h3>
          <p>
            Custom-engineered solutions to solve complex challenges
            with precision and innovation.
          </p>
        </div>

      </div>

    </div>
  );
}
