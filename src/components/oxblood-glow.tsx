type Props = {
  className?: string;
  size?: number;
  intensity?: number;
};

export function OxbloodGlow({ className = "", size = 900, intensity = 0.55 }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 glow-pulse ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(closest-side, rgba(154,40,55,${intensity}) 0%, rgba(122,31,43,${intensity * 0.6}) 35%, rgba(0,0,0,0) 70%)`,
        filter: "blur(40px)",
      }}
    />
  );
}
