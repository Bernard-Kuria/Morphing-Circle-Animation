import { PathInteractions } from "../hooks/pathInteractions";
import "./globals.css";

import { useRef } from "react";

export default function Blob() {
  const path = useRef();
  PathInteractions(path);

  return (
    <div className="w-screen h-screen box-border grid place-items-center">
      <svg viewBox="0 0 350 350" width={350} height={350}>
        <defs>
          <linearGradient id="gradient" gradientTransform="rotate(90)">
            <stop
              id="gradientStop1"
              offset="0%"
              stopColor="var(--startColor)"
            />
            <stop
              id="gradientStop2"
              offset="100%"
              stopColor="var(--stopColor)"
            />
          </linearGradient>

          <clipPath id="image-edge" clipPathUnits="userSpaceOnUse">
            <path ref={path} d="" fill="url(#gradient)"></path>
          </clipPath>
        </defs>

        {/* focus top of the image: use YMin and scale around top-center */}
        <image
          href="chill.jpg"
          width={400}
          height={700} // Match the height of the image
          transform="scale(0.85)" // Scale the image to zoom out
          preserveAspectRatio="xMidYMid slice" // Similar to object-cover
          clipPath="url(#image-edge)"
        />
      </svg>
    </div>
  );
}
