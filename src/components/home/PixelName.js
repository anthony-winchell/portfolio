import { cursorPath, linePaths, viewBoxWithCursor } from "@/lib/pixelName";

export default function PixelName() {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBoxWithCursor}
      className="w-full max-w-2xl drop-shadow-[0_0_22px_rgb(189_147_249/0.22)]"
      shapeRendering="geometricPrecision"
    >
      <defs>
        <linearGradient
          id="name-gradient"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="47"
          y2="16"
        >
          <stop offset="0" stopColor="var(--color-purple)" />
          <stop offset="0.55" stopColor="var(--color-pink)" />
          <stop offset="1" stopColor="var(--color-cyan)" />
        </linearGradient>
      </defs>

      {/* The animations live in globals.css (.type-line, .type-cursor). */}
      {linePaths.map((path) => (
        <g key={path} className="type-line">
          <path
            d={path}
            transform="translate(.4 .4)"
            fill="var(--color-line)"
            opacity=".6"
          />
          <path d={path} fill="url(#name-gradient)" />
        </g>
      ))}

      <path className="type-cursor" d={cursorPath} fill="var(--color-fg)" />
    </svg>
  );
}
