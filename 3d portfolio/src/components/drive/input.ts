import { useEffect } from "react";

export const input = { throttle: 0, steer: 0, touchThrottle: 0, touchSteer: 0 };

const KEYS: Record<string, "up" | "down" | "left" | "right"> = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};

export function useKeyboardControls(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const held = new Set<string>();
    const sync = () => {
      input.throttle = (held.has("up") ? 1 : 0) - (held.has("down") ? 1 : 0);
      input.steer = (held.has("left") ? 1 : 0) - (held.has("right") ? 1 : 0);
    };
    const down = (e: KeyboardEvent) => {
      const k = KEYS[e.code];
      if (!k) return;
      e.preventDefault();
      held.add(k);
      sync();
    };
    const up = (e: KeyboardEvent) => {
      const k = KEYS[e.code];
      if (!k) return;
      held.delete(k);
      sync();
    };
    const blur = () => {
      held.clear();
      sync();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      blur();
    };
  }, [enabled]);
}
