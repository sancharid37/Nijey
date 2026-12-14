
// src/components/common/Container/Container.jsx
//
// Keeps page content centered with a maximum width and side padding.
// Every homepage section wraps its content in this.

import "./Container.css";

function Container({ children }) {
  return <div className="container">{children}</div>;
}

export default Container;