/** Flags an instructor can have. Drawn as SVG because Windows has no flag emoji. */
export const FLAGS = { ca: "Canada", us: "United States" } as const;
export type FlagCode = keyof typeof FLAGS;

export function isFlag(v: unknown): v is FlagCode {
  return typeof v === "string" && Object.hasOwn(FLAGS, v);
}

/** Puffy, smiling versions of the flags: the maple leaf and the star have little faces. */
export function Flag({ code, height = 28 }: { code: string | null | undefined; height?: number }) {
  if (!isFlag(code)) return null;
  const width = (height * 40) / 28;
  return (
    <svg
      role="img"
      aria-label={FLAGS[code]}
      height={height}
      width={width}
      viewBox="0 0 40 28"
      style={{ display: "inline-block", flex: "none", borderRadius: height * 0.25, boxShadow: "0 0 0 1px var(--border)", verticalAlign: "middle" }}
    >
      <path fill="#fffdfa" d="M0 0h40v28H0z" />
      {code === "ca" ? (
        <>
          <path fill="#f4606c" d="M0 0h7v28H0zM33 0h7v28h-7z" />
          <path
            fill="#f4606c"
            stroke="#f4606c"
            strokeWidth="2.6"
            strokeLinejoin="round"
            strokeLinecap="round"
            d="M20 3.4 22.8 8l3.6-1.6-.5 4.8 4.2-.8-1.5 4 1 2.4-6.6 4.2h-6l-6.6-4.2 1-2.4-1.5-4 4.2.8-.5-4.8L17.2 8zM20 21v4"
          />
          <Face x={20} y={13.6} ink="#fff" blush="#ffc9cc" />
        </>
      ) : (
        <>
          <path fill="#f4606c" d="M0 0h40v5.6H0zM0 11.2h40v5.6H0zM0 22.4h40V28H0z" />
          <path fill="#5b7fd6" d="M0 0h24v22.4H0z" />
          <path
            fill="#fffdfa"
            stroke="#fffdfa"
            strokeWidth="3"
            strokeLinejoin="round"
            d="m12 3.2 2.7 5 5.6 1-3.9 4.1.7 5.6-5.1-2.4-5.1 2.4.7-5.6-3.9-4.1 5.6-1z"
          />
          <Face x={12} y={11.2} ink="#3d4f86" blush="#ffb3ba" />
        </>
      )}
    </svg>
  );
}

function Face({ x, y, ink, blush }: { x: number; y: number; ink: string; blush: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="-2.7" r="1.25" fill={ink} />
      <circle cx="2.7" r="1.25" fill={ink} />
      <path d="M-1.5 2Q0 3.8 1.5 2" fill="none" stroke={ink} strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="-4.8" cy="2" rx="1.1" ry="0.75" fill={blush} />
      <ellipse cx="4.8" cy="2" rx="1.1" ry="0.75" fill={blush} />
    </g>
  );
}
