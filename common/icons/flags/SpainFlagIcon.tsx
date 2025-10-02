export default function SpainFlagIcon() {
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
        id="mask0_spain_flag"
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
      <g mask="url(#mask0_spain_flag)">
        {/* Red stripe top */}
        <rect fill="#C60B1E" height="6.25" width="35" y="0" />

        {/* Yellow stripe middle */}
        <rect fill="#FFC400" height="12.5" width="35" y="6.25" />

        {/* Red stripe bottom */}
        <rect fill="#C60B1E" height="6.25" width="35" y="18.75" />
      </g>
    </svg>
  );
}
