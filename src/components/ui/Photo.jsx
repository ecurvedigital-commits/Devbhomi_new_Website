import { useState } from "react";
import { photoUrl } from "../../data/images";

const WIDTHS = [480, 800, 1200, 1600];

/**
 * Responsive Unsplash image: srcSet for every screen size, a shimmer
 * placeholder while loading, and a soft fade/zoom-in once it arrives.
 * The wrapper is the sizing box; pass size/aspect classes via className.
 */
const Photo = ({ id, alt, className = "", imgClassName = "", sizes = "(min-width: 1024px) 50vw, 100vw", eager = false }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    // Only add `relative` when the caller hasn't positioned the box itself (e.g. "absolute inset-0").
    <div className={`${/(^|\s)(absolute|fixed)(\s|$)/.test(className) ? "" : "relative "}overflow-hidden bg-latte ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-linear-to-br from-latte via-sand/60 to-latte" />}
      <img
        src={photoUrl(id, 1200)}
        srcSet={WIDTHS.map((w) => `${photoUrl(id, w)} ${w}w`).join(", ")}
        sizes={sizes}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-1000 ease-out ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
        } ${imgClassName}`}
      />
    </div>
  );
};

export default Photo;
