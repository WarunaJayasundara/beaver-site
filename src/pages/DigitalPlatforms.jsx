import "../styles/ServicePages.css";

export default function DigitalPlatforms() {
  return (
    <div className="service-page">

      <button className="back-btn" onClick={() => window.history.back()}>
        Back To The Page
      </button>

      <h1>Digital Platforms & Applications</h1>

      <p className="subtitle">
        Designing and building the digital tools to transform your vision
        into reality.
      </p>

      <h2>Divisions</h2>

      <div className="grid-2">

        <div>
          <h3>Software Development</h3>
          <p>
            Tailored software solutions built to enhance functionality
            and productivity.
          </p>
        </div>

        <div>
          <h3>Mobile Application Development</h3>
          <p>
            User-friendly, feature-rich mobile apps that bring your ideas to
            the fingertips of your audience.
          </p>
        </div>

        <div>
          <h3>Website Development</h3>
          <p>
            Bespoke websites designed to tell your story, engage users,
            and achieve results.
          </p>
        </div>

      </div>

    </div>
  );
}
