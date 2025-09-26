import * as React from "react";

type Props = {
  className?: string;
};

export default function SimpleHeroBackground({ className }: Props) {
  return (
    <div
      className={`h-full w-full absolute ${className || ""}`}
      style={{ pointerEvents: "none" }}
    >
      <svg
        fill="none"
        height="1010"
        viewBox="0 0 1536 1010"
        width="1536"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57_150)">
          <rect fill="#E9E9E9" height="1010" width="1536" />
          <g filter="url(#filter0_f_57_150)">
            <path
              d="M841.411 1125.43C736.47 1292.23 -79.2735 1397.21 -246.084 1292.26C-412.894 1187.32 -259.098 818.381 -154.157 651.58C-49.216 484.778 241.116 498.853 407.926 603.799C574.736 708.745 946.352 958.625 841.411 1125.43Z"
              fill="url(#paint0_linear_57_150)"
              fillOpacity="0.4"
            />
          </g>
          <g filter="url(#filter1_f_57_150)">
            <path
              d="M1017.91 1634.31C689.002 1638.75 -198.617 591.471 -203.061 262.549C-207.505 -66.3732 448.877 -185.895 777.782 -190.339C1106.69 -194.782 1350.55 224.655 1355 553.577C1359.44 882.499 1346.81 1629.87 1017.91 1634.31Z"
              fill="url(#paint1_linear_57_150)"
              fillOpacity="0.4"
            />
          </g>
          <g filter="url(#filter2_f_57_150)">
            <path
              d="M360.411 61.4267C255.47 228.229 -560.273 333.209 -727.084 228.263C-893.894 123.317 -740.098 -245.619 -635.157 -412.42C-530.216 -579.222 -239.884 -565.147 -73.0742 -460.201C93.736 -355.255 465.352 -105.375 360.411 61.4267Z"
              fill="url(#paint2_linear_57_150)"
              fillOpacity="0.4"
            />
          </g>
        </g>
        <defs>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1608.91"
            id="filter0_f_57_150"
            width="1979.62"
            x="-719.839"
            y="125.389"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_57_150"
              stdDeviation="200"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="2624.7"
            id="filter1_f_57_150"
            width="2358.67"
            x="-603.084"
            y="-590.374"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_57_150"
              stdDeviation="200"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1608.91"
            id="filter2_f_57_150"
            width="1979.62"
            x="-1200.84"
            y="-938.611"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_57_150"
              stdDeviation="200"
            />
          </filter>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint0_linear_57_150"
            x1="490.185"
            x2="-5.58469"
            y1="655.551"
            y2="1443.57"
          >
            <stop stopColor="#FD88FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint1_linear_57_150"
            x1="1357.19"
            x2="-196.654"
            y1="715.779"
            y2="736.773"
          >
            <stop stopColor="#88D1FF" />
            <stop offset="1" stopColor="#DAF1FF" stopOpacity="0.87" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint2_linear_57_150"
            x1="9.18532"
            x2="-486.585"
            y1="-408.449"
            y2="379.57"
          >
            <stop stopColor="#FFA888" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <clipPath id="clip0_57_150">
            <path d="M0 0H1536V1010H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
