// src/components/common/SectionHeading/SectionHeading.jsx
//
// A section title with an optional smaller line underneath.

import "./SectionHeading.css";

function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading-title">{title}</h2>
      {subtitle && <p className="section-heading-subtitle">{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;