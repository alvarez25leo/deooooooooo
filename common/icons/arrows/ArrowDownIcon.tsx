interface Props {
  fill?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
}

export default function ArrowDownIcon({
  fill = "currentColor",
  width = 24,
  height = 24,
  className,
}: Props) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={height}
      viewBox="0 0 30 30"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M23.75 11.25L20.8333 13.75M6.25 11.25L15 18.75L17.1875 16.875"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  );
}
