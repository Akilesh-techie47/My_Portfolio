import { useDrive } from "@/store/drive";
import { ZONES, WORLD_HALF } from "@/data/portfolio";

const SIZE = 132;

export function Minimap() {
  const car = useDrive((s) => s.car);
  const visited = useDrive((s) => s.visited);
  const to = (v: number) => ((v + WORLD_HALF) / (WORLD_HALF * 2)) * SIZE;

  return (
    <div
      className="relative rounded-xl border border-line bg-sand/85 shadow-sm backdrop-blur"
      style={{ width: SIZE, height: SIZE }}
    >
      {ZONES.map((z) => (
        <span
          key={z.id}
          title={z.label}
          className={`absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
            visited.includes(z.id) ? "bg-gold" : "bg-forest-leaf/50"
          }`}
          style={{ left: to(z.position[0]), top: to(z.position[1]) }}
        />
      ))}
      <span
        className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-autumn ring-2 ring-autumn/30"
        style={{ left: to(car.x), top: to(car.z) }}
      />
      <span className="absolute bottom-1 left-0 right-0 text-center font-mono text-[9px] uppercase tracking-widest text-ink-mist">
        {visited.length}/{ZONES.length} explored
      </span>
    </div>
  );
}
