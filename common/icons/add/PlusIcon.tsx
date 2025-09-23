import * as React from "react";

interface Props {
  fill?: string;
  width?: number;
  height?: number;
}

export default function PlusIcon({ width = 15, height = 15, fill = "currentColor"}: React.SVGProps<SVGSVGElement> & Props) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.90625 1.875C8.90625 1.09835 8.27665 0.46875 7.5 0.46875C6.72335 0.46875 6.09375 1.09835 6.09375 1.875L6.09375 6.0938H1.875C1.09835 6.0938 0.46875 6.7234 0.46875 7.50005C0.46875 8.2767 1.09835 8.9063 1.875 8.9063H6.09375V13.125C6.09375 13.9016 6.72335 14.5312 7.5 14.5312C8.27665 14.5312 8.90625 13.9016 8.90625 13.125L8.90625 8.9063H13.125C13.9016 8.9063 14.5312 8.2767 14.5312 7.50005C14.5312 6.7234 13.9016 6.0938 13.125 6.0938H8.90625V1.875Z"
        fill={fill}
      />
    </svg>
  );
}
