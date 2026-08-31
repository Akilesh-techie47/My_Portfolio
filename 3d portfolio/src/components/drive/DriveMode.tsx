import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from "lucide-react";
import { World } from "./World";
import { Minimap } from "./Minimap";
import { input, useKeyboardControls } from "./input";
import { useDrive } from "@/store/drive";
import { ZONES, portfolio } from "@/data/portfolio";
import { ZoneSection } from "@/components/SectionContent";

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const on = () => setM(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return m;
}

function HoldButton({
  onHold,
  onRelease,
  children,
  label,
}: {
  onHold: () => void;
  onRelease: () => void;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        onHold();
      }}
      onPointerUp={onRelease}
      onPointerLeave={onRelease}
      onPointerCancel={onRelease}
      className="grid size-16 touch-none select-none place-items-center rounded-full border border-line bg-sand/90 text-forest shadow-md active:bg-moss"
    >
      {children}
    </button>
  );
}

function TouchControls() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-20 flex items-end justify-between px-6">
      <div className="pointer-events-auto flex gap-3">
        <HoldButton
          label="Steer left"
          onHold={() => (input.touchSteer = 1)}
          onRelease={() => (input.touchSteer = 0)}
        >
          <ChevronLeft />
        </HoldButton>
        <HoldButton
          label="Steer right"
          onHold={() => (input.touchSteer = -1)}
          onRelease={() => (input.touchSteer = 0)}
        >
          <ChevronRight />
        </HoldButton>
      </div>
      <div className="pointer-events-auto flex flex-col gap-3">
        <HoldButton
          label="Accelerate"
          onHold={() => (input.touchThrottle = 1)}
          onRelease={() => (input.touchThrottle = 0)}
        >
          <ChevronUp />
        </HoldButton>
        <HoldButton
          label="Reverse"
          onHold={() => (input.touchThrottle = -1)}
          onRelease={() => (input.touchThrottle = 0)}
        >
          <ChevronDown />
        </HoldButton>
      </div>
    </div>
  );
}

function ZonePanel({ mobile }: { mobile: boolean }) {
  const activeZone = useDrive((s) => s.activeZone);
  const closePanel = useDrive((s) => s.closePanel);
  const zone = ZONES.find((z) => z.id === activeZone);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closePanel();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [closePanel]);

  return (
    <AnimatePresence>
      {zone && (
        <motion.aside
          key={zone.id}
          initial={mobile ? { y: "100%" } : { x: "110%" }}
          animate={mobile ? { y: 0 } : { x: 0 }}
          exit={mobile ? { y: "100%" } : { x: "110%" }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="fixed z-30 overflow-y-auto border border-line bg-sand/97 p-6 shadow-2xl backdrop-blur
            inset-x-0 bottom-0 max-h-[72vh] rounded-t-3xl
            md:bottom-auto md:left-auto md:right-4 md:top-20 md:max-h-[calc(100vh-6rem)] md:w-[min(560px,42vw)] md:rounded-2xl"
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-autumn">
                {zone.label}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-forest">{zone.section}</h2>
            </div>
            <button
              onClick={closePanel}
              aria-label="Close panel"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-card text-ink-mist transition-colors hover:bg-moss"
            >
              <X className="size-4" />
            </button>
          </div>
          <ZoneSection id={zone.id} />
          <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-ink-mist">
            Close to keep driving · Esc
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function Prompt() {
  const nearZone = useDrive((s) => s.nearZone);
  const zone = ZONES.find((z) => z.id === nearZone);
  return (
    <AnimatePresence>
      {zone && (
        <motion.div
          key={zone.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="pointer-events-none fixed inset-x-0 top-24 z-20 flex justify-center px-4"
        >
          <span className="rounded-full border border-line bg-sand/90 px-4 py-2 text-center text-sm font-medium text-forest shadow-sm">
            Drive into <strong>{zone.label}</strong> to see {zone.section}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function DriveMode({ onSwitch }: { onSwitch: () => void }) {
  const started = useDrive((s) => s.started);
  const setStarted = useDrive((s) => s.setStarted);
  const visited = useDrive((s) => s.visited);
  const mobile = useIsMobile();
  useKeyboardControls(started && !mobile);

  return (
    <div className="fixed inset-0 overflow-hidden bg-sand">
      {started && <World />}

      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4">
        <div className="pointer-events-auto">{started && <Minimap />}</div>
        <button
          onClick={onSwitch}
          className="pointer-events-auto rounded-full border border-line bg-sand/90 px-4 py-2 text-xs font-semibold text-forest shadow-sm transition-colors hover:bg-moss"
        >
          Skip 3D — View Classic Portfolio
        </button>
      </div>

      {started && mobile && <TouchControls />}
      {started && <Prompt />}
      <ZonePanel mobile={mobile} />

      {started && visited.length === ZONES.length && (
        <div className="pointer-events-none fixed inset-x-0 bottom-28 z-20 flex justify-center md:bottom-6">
          <span className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg">
            🏁 You've explored every zone — thanks for driving!
          </span>
        </div>
      )}

      <AnimatePresence>
        {!started && (
          <motion.div
            exit={{ opacity: 0 }}
            className="paper-grid fixed inset-0 z-40 grid place-items-center bg-sand px-6"
          >
            <div className="max-w-lg text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-autumn">
                Interactive 3D portfolio
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-forest sm:text-6xl">
                {portfolio.name}
              </h1>
              <p className="mt-3 text-lg text-forest-leaf">{portfolio.role}</p>
              <p className="mt-4 text-sm text-ink-mist">
                Drive a car around a small forest island. Roll into any glowing ring to open that
                part of my portfolio.
              </p>
              <button
                onClick={() => setStarted(true)}
                className="mt-8 rounded-full bg-autumn px-8 py-3 text-sm font-semibold text-destructive-foreground shadow-lg transition-opacity hover:opacity-90"
              >
                Click / Tap to start driving
              </button>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-ink-mist">
                WASD / Arrow keys · touch controls on mobile
              </p>
              <button
                onClick={onSwitch}
                className="mt-6 block w-full text-xs font-semibold text-ink-mist underline underline-offset-4 hover:text-forest"
              >
                Prefer to read? View the classic portfolio
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
