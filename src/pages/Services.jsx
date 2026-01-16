import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "../styles/Services.css";
import Group65 from "../assets/Group65.png";

export default function Services() {
  const location = useLocation();

  // ✅ FIX: scroll to section when coming from Blog
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="services-page">

      

      {/* ================= CREATIVE ================= */}
      <section id="creative" className="service-section">
        <h1 className="service-title">Creative Media Solutions</h1>

        <p className="service-desc">
          Bring your brand and ideas to life with unforgettable visuals,
          sound, and gameplay.
        </p>

        <h2 className="division-title">Divisions</h2>

        <div className="service-card left">
          <h3>Digital Advertising & Entertainment</h3>
          <p>
            Crafting impactful advertisements and immersive entertainment
            experiences to engage your audience on a deeper level.
          </p>
        </div>

        <div className="service-card right">
          <h3>Digital Audio Production</h3>
          <p>
            From original compositions to sound design, we produce exceptional
            audio that elevates every project.
          </p>
        </div>

        <div className="service-card left">
          <h3>3D Animation</h3>
          <p>
            Stunning visual storytelling through high-quality animations that
            captivate and inspire.
          </p>
        </div>

        <div className="service-card right">
          <h3>Game Development</h3>
          <p>
            Developing immersive, innovative games with unique concepts and
            unforgettable gameplay.
          </p>
        </div>

        <h2 className="division-title">Software Engineering Divisions</h2>

        <div className="creative-image-wrapper">
          <img
            src={Group65}
            alt="Software Engineering Divisions"
            className="creative-image"
          />
        </div>
      </section>

      {/* ================= DIGITAL ================= */}
      <section id="digital" className="service-section">
        <h1 className="service-title">Digital Platforms & Applications</h1>

        <p className="service-desc">
          Designing and building the digital tools to transform your vision
          into reality.
        </p>

        <h2 className="division-title">Divisions</h2>

        <div className="service-card left">
          <h3>Software Development</h3>
          <p>
            Tailored software solutions built to enhance functionality and
            productivity.
          </p>
        </div>

        <div className="service-card right">
          <h3>Mobile Application Development</h3>
          <p>
            User-friendly, feature-rich mobile apps that bring your ideas
            to the fingertips of your audience.
          </p>
        </div>

        <div className="service-card left">
          <h3>Website Development</h3>
          <p>
            Bespoke websites designed to tell your story, engage users,
            and achieve results.
          </p>
        </div>
      </section>

      {/* ================= SMART ================= */}
      <section id="smart" className="service-section">
        <h1 className="service-title">Smart Engineering & Automation</h1>

        <p className="service-desc">
          Revolutionizing operations with intelligent solutions and
          advanced automation.
        </p>

        <h2 className="division-title">Divisions</h2>

        <div className="service-card left">
          <h3>Automation Solutions</h3>
          <p>
            Streamlining workflows with tailored automation systems to boost
            efficiency.
          </p>
        </div>

        <div className="service-card right">
          <h3>IoT Solutions</h3>
          <p>
            Harnessing the power of connectivity with smart IoT integrations
            for homes and industries.
          </p>
        </div>

        <div className="service-card left">
          <h3>Engineering Smart Solutions</h3>
          <p>
            Custom-engineered solutions to solve complex challenges with
            precision and innovation.
          </p>
        </div>
      </section>

      {/* ================= R&D ================= */}
      <section id="rnd" className="service-section">
        <h1 className="service-title">R&D & Innovation</h1>

        <p className="service-desc">
          Turning bold ideas into groundbreaking solutions for a better tomorrow.
        </p>

        <h2 className="division-title">Divisions</h2>

        <div className="service-card left">
          <h3>R&D Solutions</h3>
          <p>
            Pioneering research initiatives and custom development to address
            unique challenges.
          </p>
        </div>

        <div className="service-card right">
          <h3>Engineering Innovations</h3>
          <p>
            Creating advanced prototypes, designs, and systems to lead
            industry advancements.
          </p>
        </div>
      </section>

    </div>
  );
}
