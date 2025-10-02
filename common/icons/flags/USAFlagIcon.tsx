export default function USAFlagIcon() {
  return (
    <svg
      fill="none"
      height="25"
      viewBox="0 0 35 25"
      width="35"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        fill="white"
        height="24.5"
        rx="1.75"
        stroke="#F5F5F5"
        strokeWidth="0.5"
        width="34.5"
        x="0.25"
        y="0.25"
      />
      <mask
        height="25"
        id="mask0_usa_flag"
        maskUnits="userSpaceOnUse"
        style={{ maskType: "luminance" }}
        width="35"
        x="0"
        y="0"
      >
        <rect
          fill="white"
          height="24.5"
          rx="1.75"
          stroke="white"
          strokeWidth="0.5"
          width="34.5"
          x="0.25"
          y="0.25"
        />
      </mask>
      <g mask="url(#mask0_usa_flag)">
        {/* Red stripes */}
        <rect fill="#B22234" height="1.92" width="35" y="0" />
        <rect fill="#B22234" height="1.92" width="35" y="3.85" />
        <rect fill="#B22234" height="1.92" width="35" y="7.69" />
        <rect fill="#B22234" height="1.92" width="35" y="11.54" />
        <rect fill="#B22234" height="1.92" width="35" y="15.38" />
        <rect fill="#B22234" height="1.92" width="35" y="19.23" />
        <rect fill="#B22234" height="1.92" width="35" y="23.08" />

        {/* Blue canton */}
        <rect fill="#3C3B6E" height="13.46" width="14" x="0" y="0" />

        {/* Stars (simplified) */}
        <g fill="white">
          <circle cx="2.5" cy="2" r="0.6" />
          <circle cx="5.5" cy="2" r="0.6" />
          <circle cx="8.5" cy="2" r="0.6" />
          <circle cx="11.5" cy="2" r="0.6" />
          <circle cx="4" cy="3.5" r="0.6" />
          <circle cx="7" cy="3.5" r="0.6" />
          <circle cx="10" cy="3.5" r="0.6" />
          <circle cx="2.5" cy="5" r="0.6" />
          <circle cx="5.5" cy="5" r="0.6" />
          <circle cx="8.5" cy="5" r="0.6" />
          <circle cx="11.5" cy="5" r="0.6" />
          <circle cx="4" cy="6.5" r="0.6" />
          <circle cx="7" cy="6.5" r="0.6" />
          <circle cx="10" cy="6.5" r="0.6" />
          <circle cx="2.5" cy="8" r="0.6" />
          <circle cx="5.5" cy="8" r="0.6" />
          <circle cx="8.5" cy="8" r="0.6" />
          <circle cx="11.5" cy="8" r="0.6" />
          <circle cx="4" cy="9.5" r="0.6" />
          <circle cx="7" cy="9.5" r="0.6" />
          <circle cx="10" cy="9.5" r="0.6" />
        </g>
      </g>
    </svg>
  );
}
