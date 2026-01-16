import { Link } from "react-router-dom";
import "../styles/Portfolio.css";

const projects = [
  {
    id: 1,
    title: "Music Production Project",
    image: "/images/portfolio/portfolio1.jpg",

  },
  {
    id: 2,
    title: "3D Animation Showcase",
    image: "/images/portfolio/portfolio2.jpg",

  },
  {
    id: 3,
    title: "Game Development Concept",
    image: "/images/portfolio/portfolio3.jpg",

  },
  {
    id: 4,
    title: "Smart Automation System",
    image: "/images/portfolio/portfolio4.jpg",

  },
];

export default function Portfolio() {
  return (
    <div className="portfolio-page">
      <h1 className="portfolio-title">Where Creativity Comes Alive</h1>

      <p className="portfolio-desc">
        Explore our projects in music, animation, gaming, and smart solutions.
        Witness the innovation that defines Beaver Creation.
      </p>

      <div className="portfolio-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/portfolio/${project.id}`}
            className="portfolio-card"
          >
            <div
              className="portfolio-image"
              style={{ backgroundImage: `url(${project.image})` }}
            />
            <h3>{project.title}</h3>
          </Link>
        ))}
      </div>

      <div className="portfolio-cta">
        <Link to="/projects" className="cta-btn">
          View Our Work
        </Link>
      </div>
    </div>
  );
}
