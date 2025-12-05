import React, { useEffect } from "react";
import bg from "../assets/homebackground.jpg";
import "../styles/Home.css";

export default function Home() {

  useEffect(() => {
    const page = document.querySelector(".home-page");
    if (!page) return;

    function onScroll() {
      const scrolled = window.scrollY;
      const offset = scrolled * 0.015;
      page.style.backgroundPosition = `center calc(20% + ${offset}px)`;
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="home-page" style={{ backgroundImage: `url(${bg})` }}>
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
