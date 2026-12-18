export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="7"
        stroke="#1f573f"
        strokeWidth="1.75"
        fill="#fdfbf7"
      />
      <path
        d="M16 23V13"
        stroke="#1f573f"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M16 15.5C16 11.5 19.2 9 22.5 9C22.5 13 19.8 15.5 16 15.5Z"
        fill="#1f573f"
      />
      <path
        d="M16 18.5C16 14.5 12.8 12 9.5 12C9.5 16 12.2 18.5 16 18.5Z"
        stroke="#1f573f"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 23H21.5"
        stroke="#1f573f"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
