import * as React from "react";

type Props = {
  className?: string;
};

export default function FooterBackground(className: Props) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 w-full h-full -z-10 ${className || ""}`}
    >
      <svg
        fill="none"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: "100%", height: "100%", display: "block" }}
        viewBox="0 0 1920 1416"
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_24_389)">
          <rect fill="#1E1E1E" height="1416" width="1920" />
          <g filter="url(#filter0_f_24_389)">
            <path
              d="M2588 -190.937C2588 129.958 1555.9 982 1235.36 982C914.814 982 807 340.145 807 19.2494C807 -301.646 1218.89 -534 1539.43 -534C1859.97 -534 2588 -511.833 2588 -190.937Z"
              fill="url(#paint0_linear_24_389)"
              fillOpacity="0.3"
            />
          </g>
          <g filter="url(#filter1_f_24_389)">
            <path
              d="M1531 368.355C1531 606.275 766.052 1238 528.48 1238C290.907 1238 211 762.113 211 524.193C211 286.273 516.273 114 753.845 114C991.418 114 1531 130.436 1531 368.355Z"
              fill="url(#paint1_linear_24_389)"
              fillOpacity="0.2"
            />
          </g>
        </g>
        <defs>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="2116"
            id="filter0_f_24_389"
            width="2381"
            x="507"
            y="-834"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_24_389"
              stdDeviation="150"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1724"
            id="filter1_f_24_389"
            width="1920"
            x="-89"
            y="-186"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_24_389"
              stdDeviation="150"
            />
          </filter>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint0_linear_24_389"
            x1="1697.5"
            x2="1697.5"
            y1="-534"
            y2="982"
          >
            <stop stopColor="#007BFC" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint1_linear_24_389"
            x1="871"
            x2="871"
            y1="114"
            y2="1238"
          >
            <stop stopColor="#FD88FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <clipPath id="clip0_24_389">
            <rect fill="white" height="1416" width="1920" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
