interface Props {
  fill?: string;
}

export default function ArrowLeftIcon({ fill = "currentColor" }: Props) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 19L9 12L10.5 10.25M15 5L13 7.33333"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
