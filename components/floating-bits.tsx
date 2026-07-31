/**
 * Faint code glyphs that slowly bob around a section — purely decorative.
 * Fixed slot positions (no randomness) so server and client render match.
 * Place inside a `relative overflow-hidden` section, before the content.
 */
const SLOTS = [
  { left: "6%", top: "16%", size: 42, dur: 9, delay: 0, rot: -8 },
  { left: "88%", top: "12%", size: 34, dur: 11, delay: 1.5, rot: 10 },
  { left: "10%", top: "74%", size: 30, dur: 10, delay: 3, rot: 6 },
  { left: "82%", top: "70%", size: 48, dur: 12, delay: 2, rot: -12 },
  { left: "46%", top: "7%", size: 26, dur: 13, delay: 4, rot: 0 },
  { left: "62%", top: "86%", size: 36, dur: 9.5, delay: 0.8, rot: 14 },
]

export function FloatingBits({
  glyphs,
  tone = "light",
}: {
  glyphs: string[]
  tone?: "light" | "dark"
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {glyphs.map((glyph, i) => {
        const s = SLOTS[i % SLOTS.length]
        return (
          <span
            key={i}
            className="absolute select-none"
            style={{ left: s.left, top: s.top, transform: `rotate(${s.rot}deg)` }}
          >
            <span
              className={`bit-bob inline-block font-mono font-bold ${
                tone === "dark" ? "text-white/35" : "text-primary/25"
              }`}
              style={{
                fontSize: s.size,
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.delay}s`,
              }}
            >
              {glyph}
            </span>
          </span>
        )
      })}
    </div>
  )
}
