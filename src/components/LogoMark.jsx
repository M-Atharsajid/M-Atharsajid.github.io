/* ---------- Brand monogram: gradient badge with a custom "A" ---------- */
function LogoMark({ className = "logo-mark" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      role="img"
      aria-label="Athar logo"
    >
      <defs>
        <linearGradient
          id="atharLogoGrad"
          x1="2"
          y1="2"
          x2="38"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7c5cff" />
          <stop offset="0.55" stopColor="#9d7bff" />
          <stop offset="1" stopColor="#19e3c2" />
        </linearGradient>
        <linearGradient
          id="atharLogoSheen"
          x1="6"
          y1="4"
          x2="20"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* badge */}
      <rect x="1.5" y="1.5" width="37" height="37" rx="11.5" fill="url(#atharLogoGrad)" />
      {/* soft top sheen for depth */}
      <rect x="1.5" y="1.5" width="37" height="22" rx="11.5" fill="url(#atharLogoSheen)" />

      {/* stylized "A" */}
      <path
        d="M12.4 28.6 L20 10.6 L27.6 28.6"
        stroke="#07080d"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.7 22.3 H24.3"
        stroke="#07080d"
        strokeWidth="2.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default LogoMark;
