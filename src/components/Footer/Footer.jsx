// src/components/layout/Footer/Footer.jsx
//
// Bottom of every page: shop name, Instagram link, city, copyright.

import Container from "../common/Container/Container.jsx";
import { SHOP_NAME, SHOP_CITY, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../../lib/constants.js";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <div className="footer-row">
          <div>
            <p className="footer-brand">{SHOP_NAME}</p>
            <p className="footer-text">
              Handmade wooden pieces from {SHOP_CITY}. Shipping across India.
            </p>
          </div>
          <a
            href={INSTAGRAM_URL}
            className="footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            @{INSTAGRAM_HANDLE}
          </a>
        </div>
        <p className="footer-copy">© {year} {SHOP_NAME}. All rights reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;