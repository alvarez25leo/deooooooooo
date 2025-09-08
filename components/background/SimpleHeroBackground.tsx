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
        width="1536"
        height="1010"
        viewBox="0 0 1536 1010"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57_150)">
          <rect width="1536" height="1010" fill="#E9E9E9"/>
          <g filter="url(#filter0_f_57_150)">
            <path d="M841.411 1125.43C736.47 1292.23 -79.2735 1397.21 -246.084 1292.26C-412.894 1187.32 -259.098 818.381 -154.157 651.58C-49.216 484.778 241.116 498.853 407.926 603.799C574.736 708.745 946.352 958.625 841.411 1125.43Z" fill="url(#paint0_linear_57_150)" fillOpacity="0.4"/>
          </g>
          <g filter="url(#filter1_f_57_150)">
            <path d="M1017.91 1634.31C689.002 1638.75 -198.617 591.471 -203.061 262.549C-207.505 -66.3732 448.877 -185.895 777.782 -190.339C1106.69 -194.782 1350.55 224.655 1355 553.577C1359.44 882.499 1346.81 1629.87 1017.91 1634.31Z" fill="url(#paint1_linear_57_150)" fillOpacity="0.4"/>
          </g>
          <g filter="url(#filter2_f_57_150)">
            <path d="M360.411 61.4267C255.47 228.229 -560.273 333.209 -727.084 228.263C-893.894 123.317 -740.098 -245.619 -635.157 -412.42C-530.216 -579.222 -239.884 -565.147 -73.0742 -460.201C93.736 -355.255 465.352 -105.375 360.411 61.4267Z" fill="url(#paint2_linear_57_150)" fillOpacity="0.4"/>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_57_150" x="-719.839" y="125.389" width="1979.62" height="1608.91" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_57_150"/>
          </filter>
          <filter id="filter1_f_57_150" x="-603.084" y="-590.374" width="2358.67" height="2624.7" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_57_150"/>
          </filter>
          <filter id="filter2_f_57_150" x="-1200.84" y="-938.611" width="1979.62" height="1608.91" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_57_150"/>
          </filter>
          <linearGradient id="paint0_linear_57_150" x1="490.185" y1="655.551" x2="-5.58469" y2="1443.57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FD88FF"/>
            <stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint1_linear_57_150" x1="1357.19" y1="715.779" x2="-196.654" y2="736.773" gradientUnits="userSpaceOnUse">
            <stop stopColor="#88D1FF"/>
            <stop offset="1" stopColor="#DAF1FF" stopOpacity="0.87"/>
          </linearGradient>
          <linearGradient id="paint2_linear_57_150" x1="9.18532" y1="-408.449" x2="-486.585" y2="379.57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFA888"/>
            <stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <clipPath id="clip0_57_150">
            <path d="M0 0H1536V1010H0V0Z" fill="white"/>
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
