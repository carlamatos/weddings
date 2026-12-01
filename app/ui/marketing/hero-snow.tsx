// Christmas on the homepage banners: December 1 to 26. The English homepage
// is rendered per request; the French and Spanish ones are rebuilt hourly
// (their `revalidate`), so the change shows within the hour.
export function isChristmasSeason(now = new Date()): boolean {
  return now.getMonth() === 11 && now.getDate() <= 26;
}

// Snowflakes drifting over the banner: CSS only, a dozen tiny elements moved
// with transform and opacity (no layout, no JavaScript). Each one's place,
// size, speed and delay.
const FLAKES: Array<[left: number, size: number, dur: number, delay: number, drift: number]> = [
  [4, 8, 13, -2, 30], [11, 6, 10, -8, -20], [19, 9, 15, -5, 24], [27, 7, 11, -12, -16],
  [36, 6, 14, -1, 18], [64, 7, 12, -9, -22], [72, 9, 16, -4, 26], [80, 6, 10, -7, -14],
  [87, 8, 13, -11, 20], [94, 7, 15, -3, -26], [48, 5, 12, -6, 12], [57, 6, 14, -10, -12],
];

// The banner's snow in December (placed right after its wash).
export default function HeroSnow() {
  if (!isChristmasSeason()) return null;
  return (
    <div className="hero-snow" aria-hidden="true">
      {FLAKES.map(([left, size, dur, delay, drift], i) => (
        <i key={i} style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${delay}s`, ['--drift' as string]: `${drift}px` }} />
      ))}
    </div>
  );
}
