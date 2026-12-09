import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import ANIMATIONS from "../../lottie/animations";

// The Lottie player is loaded on demand so it never slows down the first paint.
const Lottie = lazy(() => import("lottie-react").then((m) => ({ default: m.Lottie })));

/**
 * Plays one of the site's Lottie animations (see src/lottie/animations.js).
 * Pauses when off-screen; shows a still final frame for reduced-motion users.
 */
const LottieAnim = ({ name, className = "", loop = true, label }) => {
  const box = useRef(null);
  const player = useRef(null);
  const inView = useInView(box, { margin: "100px" });
  const reduce = useReducedMotion();
  // Own deep copy per player: lottie-web annotates and rewrites the data it is given.
  const data = useMemo(() => structuredClone(ANIMATIONS[name]), [name]);
  // Mount the player the first time it scrolls near the viewport, then keep it.
  const [seen, setSeen] = useState(false);
  if (inView && !seen) setSeen(true);

  useEffect(() => {
    const p = player.current;
    if (!p) return;
    if (reduce) {
      p.seek(data.op - 1);
      p.pause();
    } else if (inView) p.play();
    else p.pause();
  }, [inView, reduce, data, seen]);

  return (
    <div ref={box} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {seen ? (
        <Suspense fallback={null}>
          <Lottie
            lottieRef={player}
            src={data}
            loop={loop && !reduce}
            autoplay={!reduce}
            rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
            className="w-full h-full"
          />
        </Suspense>
      ) : null}
    </div>
  );
};

export default LottieAnim;
