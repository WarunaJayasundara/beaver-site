import "../styles/CreativeMedia.css";

export default function CreativeMediaSection() {
  return (
    <section className="creative-media">

      <div className="cm-header">
        <h1>Creative Media Solutions</h1>
        <p>
          Bring your brand and ideas to life with unforgettable visuals,
          sound, and gameplay.
        </p>
      </div>

      <h2 className="cm-title">Divisions</h2>

      <div className="cm-grid">

        <div className="cm-card">
          <h3>Digital Advertising & Entertainment</h3>
          <p>
            Crafting impactful advertisements and immersive entertainment
            experiences to engage your audience on a deeper level.
          </p>
        </div>

        <div className="cm-card">
          <h3>Digital Audio Production</h3>
          <p>
            From original compositions to sound design, we produce exceptional
            audio that elevates every project.
          </p>
        </div>

        <div className="cm-card">
          <h3>Game Development</h3>
          <p>
            Developing immersive, innovative games with unique concepts and
            unforgettable gameplay.
          </p>
        </div>

        <div className="cm-card">
          <h3>3D Animation</h3>
          <p>
            Stunning visual storytelling through high-quality animations that
            captivate and inspire.
          </p>
        </div>

      </div>

    </section>
  );
}
