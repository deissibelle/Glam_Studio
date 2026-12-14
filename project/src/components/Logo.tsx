interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-10 w-10' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Logo Fernanda Beauty"
      className={className}
    >
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#003761" />
      <rect
        x="8"
        y="8"
        width="48"
        height="48"
        rx="11"
        fill="none"
        stroke="#477EEB"
        strokeWidth="2.5"
      />
      <text
        x="32"
        y="44"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="34"
        fontWeight="600"
        fill="#FFFFFF"
      >
        F
      </text>
    </svg>
  );
}
