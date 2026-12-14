// src/components/home/Hero/Hero.jsx
//
// The top section of the homepage: headline, one supporting line,
// and a button that scrolls down to the products.

import Container from "../../common/Container/Container.jsx";
import Button from "../../common/Button/Button.jsx";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <Container>
        <p className="hero-eyebrow">Thrifted in Kolkata</p>
        <h1 className="hero-title">
          One of a kind clothes and caps.
        </h1>
        <p className="hero-text">
          Every piece is a single find. One size, one piece, and once it's sold,
          it's gone.
        </p>
        <div className="hero-actions">
          <a href="#new-arrivals" className="btn btn-primary">
            Shop new arrivals
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Hero;