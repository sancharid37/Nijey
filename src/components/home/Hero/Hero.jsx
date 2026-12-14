// src/components/home/Hero/Hero.jsx
//
// The top section of the homepage: headline, one supporting line,
// and a button that scrolls down to the products.

import Container from "../../common/Container/Container.jsx";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <Container>
        <p className="hero-eyebrow">Handmade in Kolkata</p>
        <h1 className="hero-title">Small things, made from wood.</h1>
        <p className="hero-text">
          Each piece is shaped by hand, one at a time. Once it finds a home,
          it's gone.
        </p>
        <div className="hero-actions">
          <a href="#new-arrivals" className="btn btn-primary">
            See what's new
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Hero;