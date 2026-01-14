import { Link } from "react-router-dom";
import "../styles/Blog.css";
import heroImg from "../assets/what-we-do.jpg"; // your image

export default function Blog() {
  return (
    <section className="blog-hero">
      {/* background image */}
      <div
        className="blog-bg"
        style={{ backgroundImage: `url(${heroImg})` }}
      />

      {/* dark overlay */}
      <div className="blog-overlay" />

      {/* content */}
      <div className="blog-content">
        <h1 className="blog-title">What We Do</h1>
        <div className="blog-line" />

        <div className="blog-services">
          <Link to="/services#creative" className="blog-card white">
            <h2>Creative Media Solutions</h2>
            <p>Visuals, audio, animation & immersive experiences.</p>
          </Link>

          <Link to="/services#digital" className="blog-card white">
            <h2>Digital Platforms & Applications</h2>
            <p>Web, mobile and scalable digital solutions.</p>
          </Link>

          <Link to="/services#rnd" className="blog-card green">
            <h2>R&D & Innovation</h2>
            <p>Research-driven development & future tech.</p>
          </Link>

          <Link to="/services#smart" className="blog-card green">
            <h2>Smart Engineering & Solutions</h2>
            <p>Automation, IoT & intelligent systems.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
