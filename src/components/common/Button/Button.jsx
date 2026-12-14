// src/components/common/Button/Button.jsx
//
// A reusable button. It renders a router <Link> when you pass `to`
// (internal page), a plain <a> when you pass `href` (outside links like
// Instagram or WhatsApp), and a real <button> otherwise.
//
// Props:
//   variant: "primary" (black) or "secondary" (outlined)
//   to / href: where it goes
//   children: the text inside

import { Link } from "react-router-dom";
import "./Button.css";

function Button({ variant = "primary", to, href, children, ...rest }) {
  const className = `btn btn-${variant}`;

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}

export default Button;