/**
 * Subtle developer-themed backdrop.
 * Slow-drifting code tokens + a faint scrolling code column + masked grid.
 * Low opacity, monochrome, non-distracting — readability always wins.
 */

const TOKENS = [
  { t: "</>", x: "6%", y: "18%", s: "text-2xl", d: 26 },
  { t: "{ }", x: "88%", y: "12%", s: "text-3xl", d: 32 },
  { t: "<div>", x: "14%", y: "64%", s: "text-xl", d: 30 },
  { t: "=>", x: "78%", y: "70%", s: "text-2xl", d: 24 },
  { t: "const", x: "44%", y: "30%", s: "text-lg", d: 34 },
  { t: "[ ]", x: "92%", y: "48%", s: "text-2xl", d: 28 },
  { t: "</html>", x: "4%", y: "40%", s: "text-base", d: 36 },
  { t: "function()", x: "60%", y: "84%", s: "text-base", d: 30 },
  { t: "01001010", x: "30%", y: "90%", s: "text-sm", d: 38 },
  { t: "git push", x: "70%", y: "24%", s: "text-sm", d: 33 },
  { t: "npm run dev", x: "22%", y: "8%", s: "text-sm", d: 35 },
  { t: "</body>", x: "50%", y: "58%", s: "text-base", d: 27 },
];

const STREAM = [
  "const dev = 'Keith';",
  "function build() {",
  "  return <App />;",
  "}",
  "git commit -m 'ship'",
  "export default Portfolio;",
  "0101 1100 0011",
  "<section id='hero' />",
  "npm run deploy",
  "while (learning) {}",
];

export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* faint grid */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)] opacity-40" />

      {/* drifting code tokens */}
      {TOKENS.map((tok, i) => (
        <span
          key={i}
          className={`code-drift absolute select-none font-mono ${tok.s} font-medium text-foreground/[0.05]`}
          style={{ left: tok.x, top: tok.y, ["--dur" as string]: `${tok.d}s`, animationDelay: `${(i % 6) * -3}s` }}
        >
          {tok.t}
        </span>
      ))}

      {/* slow scrolling terminal-style column */}
      <div className="absolute right-[8%] top-0 hidden h-full w-48 overflow-hidden lg:block [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
        <div className="code-stream space-y-3 font-mono text-xs text-foreground/[0.045]" style={{ ["--dur" as string]: "30s" }}>
          {[...STREAM, ...STREAM].map((line, i) => (
            <p key={i} className="whitespace-nowrap">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
