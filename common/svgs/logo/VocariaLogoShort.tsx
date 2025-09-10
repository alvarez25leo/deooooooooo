interface Props {
  fill?: string;
}

export default function VocariaLogoShort({ fill = "currentColor" }: Props) {
  return (
    <svg
      width="auto"
      height="100%"
      viewBox="0 0 263 45"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vocaria"
    >
      <path
        d="M54.5 22.5H42L25 45H12.5V22.5H25L42 0H54.5V22.5ZM12.5 22.5H0V0H12.5V22.5Z"
        fill={fill}
      />
    </svg>
  );
}