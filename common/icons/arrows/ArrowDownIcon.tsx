interface Props {
  fill?: string;
  width?: number | string;
  height?: number | string;
}

export default function ArrowDownIcon({ fill = "currentColor", width = 24, height = 24 }: Props) {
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
        d="M23.75 11.25L20.8333 13.75M6.25 11.25L15 18.75L17.1875 16.875"
        stroke={fill}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
