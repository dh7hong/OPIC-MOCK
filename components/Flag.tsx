/** Flags an instructor can have. Drawn as SVG because Windows has no flag emoji. */
export const FLAGS = { ca: "Canada", us: "United States" } as const;
export type FlagCode = keyof typeof FLAGS;

export function isFlag(v: unknown): v is FlagCode {
  return typeof v === "string" && Object.hasOwn(FLAGS, v);
}

export function Flag({ code, height = 14 }: { code: string | null | undefined; height?: number }) {
  if (!isFlag(code)) return null;
  const style = { display: "inline-block", flex: "none", borderRadius: 2, boxShadow: "0 0 0 1px var(--border)", verticalAlign: "-0.1em" };
  if (code === "ca") {
    return (
      <svg role="img" aria-label="Canada" height={height} width={height * 2} viewBox="0 0 40 20" style={style}>
        <path fill="#fff" d="M0 0h40v20H0z" />
        <path fill="#d52b1e" d="M0 0h10v20H0zM30 0h10v20H30z" />
        <path
          fill="#d52b1e"
          d="m20 2.2-1.35 2.5c-.15.27-.43.25-.7.1l-.98-.5.73 3.85c.15.7-.34.7-.58.4L15.4 6.66l-.28.96c-.03.13-.17.26-.38.22l-2.16-.45.57 2.06c.12.46.21.65-.13.77l-.77.36 3.72 3.01c.15.12.22.33.17.51l-.33 1.07c1.28-.15 2.43-.37 3.71-.5.11-.02.3.17.3.3l-.17 2.83h.68l-.1-2.82c0-.14.17-.33.28-.31 1.28.13 2.43.35 3.71.5l-.33-1.07a.46.46 0 0 1 .17-.51l3.72-3.01-.77-.36c-.34-.12-.25-.31-.13-.77l.57-2.06-2.16.45c-.21.04-.35-.09-.38-.22l-.28-.96-1.71 1.89c-.24.3-.73.3-.58-.4l.73-3.85-.98.5c-.27.15-.55.17-.7-.1z"
        />
      </svg>
    );
  }
  return (
    <svg role="img" aria-label="United States" height={height} width={height * 1.9} viewBox="0 0 38 20" style={style}>
      <path fill="#fff" d="M0 0h38v20H0z" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 40) / 13} width="38" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="15.2" height={(20 * 7) / 13} fill="#3c3b6e" />
      {Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: r % 2 ? 5 : 6 }, (_, c) => (
          <circle key={`${r}-${c}`} cx={1.27 * (r % 2 ? 2 * c + 2 : 2 * c + 1)} cy={1.08 * (r + 1)} r="0.42" fill="#fff" />
        )),
      )}
    </svg>
  );
}
