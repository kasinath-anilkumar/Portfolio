import { useEffect, useRef } from "react";
import gsap from "gsap";

function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      gsap.to(glowRef.current, {
        x: e.clientX - 192,
        y: e.clientY - 192,
        duration: 0.4,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed left-0 top-0 z-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[140px]"
    />
  );
}

export default CursorGlow;