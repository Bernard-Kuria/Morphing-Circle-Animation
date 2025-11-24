import { useEffect, useState } from "react";

import { spline } from "@georgedoescode/spline";
import { createNoise2D } from "simplex-noise";

export function PathInteractions(path) {
  const [points, setPoints] = useState([]); // State to store points

  const noise2D = createNoise2D(); // Create a 2D noise function
  const noiseStep = 0.002; // How fast we progress through "time"

  useEffect(() => {
    // Generate points only once when the component mounts
    function createPoints() {
      const points = [];
      const numPoints = 6; // Number of points
      const angleStep = (Math.PI * 2) / numPoints; // Angle between points
      const radX = 200; // Half the width of the image (350 / 2)
      const radY = 200; // Half the height of the image (350 / 2)

      for (let i = 1; i <= numPoints; i++) {
        const theta = i * angleStep;

        // Use separate radii for x and y to create an ellipse-like shape
        const x = 200 + Math.cos(theta) * radX; // Centered at (175, 175)
        const y = 200 + Math.sin(theta) * radY;

        points.push({
          x: x,
          y: y,
          originX: x,
          originY: y,
          noiseOffsetX: Math.random() * 100, // Generate random offsets here
          noiseOffsetY: Math.random() * 100,
        });
      }

      return points;
    }

    setPoints(createPoints()); // Set the points in state
  }, []); // Empty dependency array ensures this runs only once

  // Map a number from one range to another
  function map(n, start1, end1, start2, end2) {
    return ((n - start1) / (end1 - start1)) * (end2 - start2) + start2;
  }

  function noise(x, y) {
    return noise2D(x, y); // Generate noise value
  }

  useEffect(() => {
    if (points.length === 0) return; // Wait until points are initialized

    function animate() {
      if (path.current) path.current.setAttribute("d", spline(points, 1, true));

      for (let i = 0; i < points.length; i++) {
        const point = points[i];

        const nX = noise(point.noiseOffsetX, point.noiseOffsetX);
        const nY = noise(point.noiseOffsetY, point.noiseOffsetY);
        const x = map(nX, -1, 1, point.originX - 20, point.originX + 20);
        const y = map(nY, -1, 1, point.originY - 20, point.originY + 20);

        point.x = x;
        point.y = y;

        point.noiseOffsetX += noiseStep;
        point.noiseOffsetY += noiseStep;
      }

      requestAnimationFrame(animate);
    }

    animate();
  }, [points]); // Run animation whenever points are updated
}
