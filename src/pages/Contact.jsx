import { Link } from "react-router-dom";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <h1 className="contact-title">Ready to Create Magic?</h1>

      <p className="contact-desc">
        We’d love to hear your ideas and bring them to life.
      </p>

      <div className="contact-info">
        <p>
          Email: <span>contact@beavercreation.com</span>
        </p>
        <p>
          Phone: <span>+123 456 789</span>
        </p>

        <div className="contact-socials">
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#" target="_blank" rel="noopener noreferrer">X</a>
        </div>
      </div>

      {/* ROUTE TO GET IN TOUCH PAGE */}
      <Link to="/get-in-touch" className="cta-btn">
        Get in Touch
      </Link>
    </div>
  );
}
