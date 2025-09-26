import * as React from "react";

type Props = {
  className?: string;
};

export default function HeroBackground(className: Props) {
  return (
    <div
      className={`fixed inset-0 w-full h-full -z-10 ${className || ""}`}
      style={{ pointerEvents: "none" }}
    >
      <svg
        fill="none"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: "block", width: "100vw", height: "100vh" }}
        viewBox="0 0 1920 4360"
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_1_102)">
          <rect fill="white" height="4360" width="1920" />
          <g filter="url(#filter0_f_1_102)">
            <path
              d="M1963 2339.78C1963 2524.78 1367.85 3016 1183.01 3016C998.17 3016 936 2645.96 936 2460.96C936 2275.96 1173.51 2142 1358.35 2142C1543.19 2142 1963 2154.78 1963 2339.78Z"
              fill="url(#paint0_linear_1_102)"
              fillOpacity="0.3"
            />
          </g>
          <g filter="url(#filter1_f_1_102)">
            <path
              d="M317.274 1806.28C522.38 1790.06 1119.19 2407.31 1135.4 2612.39C1151.62 2817.47 746.821 2918.88 541.716 2935.1C336.611 2951.32 167.261 2699.55 151.045 2494.47C134.83 2289.39 112.169 1822.5 317.274 1806.28Z"
              fill="url(#paint1_linear_1_102)"
              fillOpacity="0.6"
            />
          </g>
          <g filter="url(#filter2_f_1_102)">
            <path
              d="M866.12 3161.02C950.417 2973.34 1778.47 2746.38 1966.13 2830.67C2153.78 2914.95 2048.29 3318.71 1964 3506.39C1879.7 3694.08 1577.53 3721.67 1389.87 3637.39C1202.21 3553.1 781.823 3348.71 866.12 3161.02Z"
              fill="url(#paint2_linear_1_102)"
              fillOpacity="0.6"
            />
          </g>
          <g filter="url(#filter3_f_1_102)">
            <path
              d="M2256.41 616.427C2151.47 783.229 1335.73 888.209 1168.92 783.263C1002.11 678.317 1155.9 309.381 1260.84 142.58C1365.78 -24.2222 1656.12 -10.1473 1822.93 94.7988C1989.74 199.745 2361.35 449.625 2256.41 616.427Z"
              fill="url(#paint3_linear_1_102)"
              fillOpacity="0.4"
            />
          </g>
          <g filter="url(#filter4_f_1_102)">
            <path
              d="M2100.41 1849.43C1995.47 2016.23 1179.73 2121.21 1012.92 2016.26C846.107 1911.32 999.903 1542.38 1104.84 1375.58C1209.78 1208.78 1500.12 1222.85 1666.93 1327.8C1833.74 1432.74 2205.35 1682.62 2100.41 1849.43Z"
              fill="url(#paint4_linear_1_102)"
              fillOpacity="0.4"
            />
          </g>
          <g filter="url(#filter5_f_1_102)">
            <path
              d="M1015.41 3945.43C910.471 4112.23 94.727 4217.21 -72.0832 4112.26C-238.893 4007.32 -85.0973 3638.38 19.8436 3471.58C124.784 3304.78 415.116 3318.85 581.926 3423.8C748.737 3528.74 1120.35 3778.62 1015.41 3945.43Z"
              fill="url(#paint5_linear_1_102)"
              fillOpacity="0.4"
            />
          </g>
          <g filter="url(#filter6_f_1_102)">
            <path
              d="M851 608.782C851 793.783 255.847 1285 71.0088 1285C-113.83 1285 -176 914.96 -176 729.958C-176 544.956 61.5118 411 246.35 411C431.189 411 851 423.78 851 608.782Z"
              fill="url(#paint6_linear_1_102)"
              fillOpacity="0.3"
            />
          </g>
          <g filter="url(#filter7_f_1_102)">
            <path
              d="M796.274 246.28C1001.38 230.062 1598.19 847.314 1614.4 1052.39C1630.62 1257.47 1225.82 1358.88 1020.72 1375.1C815.61 1391.32 646.261 1139.55 630.045 934.47C613.83 729.394 591.169 262.498 796.274 246.28Z"
              fill="url(#paint7_linear_1_102)"
              fillOpacity="0.6"
            />
          </g>
        </g>
        <defs>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1474"
            id="filter0_f_1_102"
            width="1627"
            x="636"
            y="1842"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="150"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1729.88"
            id="filter1_f_1_102"
            width="1594.85"
            x="-158.977"
            y="1505.97"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="150"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1470.14"
            id="filter2_f_1_102"
            width="1815.69"
            x="555.086"
            y="2512.56"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="150"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1608.91"
            id="filter3_f_1_102"
            width="1979.62"
            x="695.162"
            y="-383.611"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="200"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1608.91"
            id="filter4_f_1_102"
            width="1979.62"
            x="539.162"
            y="849.389"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="200"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1608.91"
            id="filter5_f_1_102"
            width="1979.62"
            x="-545.838"
            y="2945.39"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="200"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1474"
            id="filter6_f_1_102"
            width="1627"
            x="-476"
            y="111"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="150"
            />
          </filter>
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height="1729.88"
            id="filter7_f_1_102"
            width="1594.85"
            x="320.023"
            y="-54.0335"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              mode="normal"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_1_102"
              stdDeviation="150"
            />
          </filter>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint0_linear_1_102"
            x1="1449.5"
            x2="1449.5"
            y1="2142"
            y2="3016"
          >
            <stop stopColor="#FFA888" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint1_linear_1_102"
            x1="143.049"
            x2="1112.02"
            y1="2393.34"
            y2="2316.72"
          >
            <stop stopColor="#88D1FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint2_linear_1_102"
            x1="1297.33"
            x2="1695.57"
            y1="3595.82"
            y2="2709.15"
          >
            <stop stopColor="#88D1FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint3_linear_1_102"
            x1="1905.19"
            x2="1409.42"
            y1="146.551"
            y2="934.57"
          >
            <stop stopColor="#FD88FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint4_linear_1_102"
            x1="1749.19"
            x2="1253.42"
            y1="1379.55"
            y2="2167.57"
          >
            <stop stopColor="#FD88FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint5_linear_1_102"
            x1="664.186"
            x2="168.416"
            y1="3475.55"
            y2="4263.57"
          >
            <stop stopColor="#FD88FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint6_linear_1_102"
            x1="337.5"
            x2="337.5"
            y1="411"
            y2="1285"
          >
            <stop stopColor="#FFA888" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint7_linear_1_102"
            x1="622.049"
            x2="1591.02"
            y1="833.34"
            y2="756.722"
          >
            <stop stopColor="#88D1FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <clipPath id="clip0_1_102">
            <rect fill="white" height="4360" width="1920" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
