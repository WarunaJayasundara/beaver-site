import { useParams, Link } from "react-router-dom";
import "../styles/Project.css";

export default function Project() {
  const { id } = useParams();

  return (
    <div className="project-page">

      {/* Back Button */}
      <div className="project-back">
        <Link to="/portfolio">Back to Portfolio</Link>
      </div>

      {/* Hero */}
      <div className="project-hero">
        <h1 className="project-title">Project #{id}</h1>
        <p className="project-subtitle">
          This project showcases the creativity, technology, and innovation
          behind Beaver Creation’s work.
        </p>
      </div>

      {/* Cover Image */}
      <div className="project-cover">
        <img
          src={`/dummy/portfolio${id}.jpg`}
          alt={`Project ${id}`}
        />
      </div>

      {/* Content */}
      <div className="project-content">
        <h2>Project Overview</h2>
        <p>
          This is a dummy project description page. Each portfolio item can have
          its own detailed page describing the concept, tools used, creative
          process, and final outcomes. This structure allows Beaver Creation to
          showcase work professionally and consistently.
        </p>

        <div className="project-cta">
          <Link to="/get-in-touch">
            Get in Touch
          </Link>
        </div>
      </div>

    </div>
  );
}
