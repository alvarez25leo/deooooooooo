export default function PEFlagIcon() {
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
        id="mask0_229_74"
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
      <g mask="url(#mask0_229_74)">
        <rect fill="#E82438" height="25" width="11.6667" x="23.3335" />
        <path
          clipRule="evenodd"
          d="M0 25H11.6667V0H0V25Z"
          fill="#E82438"
          fillRule="evenodd"
        />
      </g>
    </svg>
  );
}
