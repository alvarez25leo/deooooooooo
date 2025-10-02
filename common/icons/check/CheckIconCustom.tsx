interface Props {
  fill?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
}

export default function CheckIconCustom({
  fill = "currentColor",
  width = 24,
  height = 24,
  className,
}: Props) {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      height={height}
      viewBox="0 0 20 20"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
        strokeWidth="2"
      />
    </svg>
  );
}
