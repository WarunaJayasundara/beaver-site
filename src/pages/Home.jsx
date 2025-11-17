import React from "react";
import bg from "../assets/homebackground.jpg";
import "../styles/Home.css";

export default function Home() {
  return (
    <div
      className="home-page"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>

      <div className="home-content">
        <h1 className="hero-title">
          Turning <br />
          Creativity <br />
          into Reality
        </h1>

        <p className="hero-desc">
          At Beaver Creation, we craft unforgettable experiences & cutting-edge
          solutions in music, gaming, animation, tech, and beyond.
        </p>

        <button className="cta-btn">Let’s Get Together</button>
      </div>
    </div>
  );
}
