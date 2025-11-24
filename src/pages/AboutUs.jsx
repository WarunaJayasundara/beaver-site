// /src/pages/AboutUs.jsx
import React, { useEffect } from "react";
import bg from "../assets/about-bg.png";
import "../styles/AboutUs.css";

export default function AboutUs() {

  useEffect(() => {
    const revealItems = document.querySelectorAll(".scroll-zoom");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("zoom-active");
          }
        });
      },
      { threshold: 0.4 }
    );

    revealItems.forEach(item => observer.observe(item));
  }, []);

  return (
    <main className="about-page" style={{ backgroundImage: `url(${bg})` }}>
      <div className="about-overlay"></div>

      <div className="about-inner">

        {/* WHO */}
        <section className="about-card about-card--who scroll-zoom">
          <div className="about-line"></div>         {/* moved ABOVE heading */}
          <h2 className="about-title">Who We Are</h2>
          <p className="about-text">
            Beaver Creation is a dynamic company where imagination meets technology.
            From digital creations such as audio production, game development,
            3D & 2D animations, software & website development to R&D smart solutions,
            we transform bold ideas into innovative creations.
          </p>
        </section>

        {/* MISSION */}
        <section className="about-card about-card--mission scroll-zoom">
          <div className="about-line"></div>         {/* moved ABOVE heading */}
          <h2 className="about-title about-title--right">Our Mission</h2>
          <p className="about-text about-text--right">
            To redefine creativity through innovation and deliver unparalleled experiences
            that inspire and captivate.
          </p>
        </section>

        {/* VISION */}
        <section className="about-card about-card--vision scroll-zoom">
          <div className="about-line"></div>         {/* moved ABOVE heading */}
          <h2 className="about-title about-title--center">Our Vision</h2>
          <p className="about-text about-text--center">
            Empowering brands, businesses, and individuals with solutions that merge
            art, technology, and storytelling.
          </p>
        </section>

      </div>
    </main>
  );
}
