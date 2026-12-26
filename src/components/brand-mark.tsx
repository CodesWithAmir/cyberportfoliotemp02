type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="8.5"
        fill="#0A0A0C"
        stroke="#1F2229"
      />
      <path
        d="M8.5 21.5V10.5L16 17.75L23.5 10.5V21.5"
        stroke="#EDEDED"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.75" cy="8.25" r="2.25" fill="#E11D48" />
    </svg>
  );
}
