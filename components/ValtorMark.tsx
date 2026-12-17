export default function ValtorMark({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 2L25 14L14 26L3 14L14 2Z"
        stroke="#E3C13B"
        strokeWidth="2.4"
      />
      <path
        d="M14 8.5L19.5 14L14 19.5L8.5 14L14 8.5Z"
        fill="#E3C13B"
      />
    </svg>
  );
}
