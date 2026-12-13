"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const [disabled, setDisabled] = useState(true);
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const hoverStateRef = useRef<"default" | "text" | "media">("default");

  const scale = useSpring(1, { stiffness: 450, damping: 28 });
  const x = useSpring(-100, { stiffness: 550, damping: 32, mass: 0.35 });
  const y = useSpring(-100, { stiffness: 550, damping: 32, mass: 0.35 });

  useEffect(() => {
    const check = () => {
      const isTouch =
        window.matchMedia("(max-width: 768px)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0;
      setDisabled(isTouch);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (disabled) return;

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX - 20);
      y.set(event.clientY - 20);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target as HTMLElement | null;
      if (!target) return;

      let nextState: "default" | "text" | "media" = "default";
      if (target.closest("canvas, img, .no-custom-cursor")) {
        nextState = "media";
      } else if (
        target.closest("p, h1, h2, h3, h4, h5, h6, span, a, li, strong, em, label, button, input, textarea")
      ) {
        nextState = "text";
      }

      if (nextState !== hoverStateRef.current) {
        hoverStateRef.current = nextState;
        scale.set(nextState === "text" ? 2.4 : nextState === "media" ? 0.5 : 1);
      }
    };

    const onLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    const onEnter = () => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [disabled, scale, x, y]);

  if (disabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ x, y, willChange: "transform" }}
    >
      <motion.div
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
        style={{ scale }}
      />
    </motion.div>
  );
}
