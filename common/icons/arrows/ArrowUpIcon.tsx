interface Props {
  fill?: string;
  width?: number | string;
  height?: number | string;
  className?: string;

}

export default function ArrowUpIcon({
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
        d="M23.75 18.75L20.8333 16.25M6.25 18.75L15 11.25L17.1875 13.125"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  );
}
