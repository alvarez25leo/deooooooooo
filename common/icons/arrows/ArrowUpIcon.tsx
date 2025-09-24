interface Props {
  fill?: string;
  width?: number | string;
  height?: number | string;
}

export default function ArrowUpIcon({ fill = "currentColor", width = 24, height = 24 }: Props) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M23.75 18.75L20.8333 16.25M6.25 18.75L15 11.25L17.1875 13.125"
        stroke={fill}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
