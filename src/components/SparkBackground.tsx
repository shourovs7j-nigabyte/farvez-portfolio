import type { CSSProperties } from "react";

// Fixed positions keep the server and client render identical.
const sparks = [
  [6, 19, 0, 2], [27, 7, 2.4, 3], [49, 29, 5.1, 2], [76, 13, 1.7, 2],
  [93, 38, 4.2, 3], [15, 58, 6.3, 2], [38, 77, 3.2, 2], [64, 56, .8, 3],
  [85, 84, 5.8, 2], [7, 91, 2.9, 2], [56, 94, 4.7, 2], [96, 66, 1.1, 2],
  ...Array.from({ length: 72 }, (_, i) => [(i * 37 + 13) % 100, (i * 59 + 11) % 100, (i * .73) % 7, i % 9 === 0 ? 4 : i % 3 === 0 ? 3 : 2]),
];

export function SparkBackground() {
  return <div className="spark-background" aria-hidden="true">
    {sparks.map(([x,y,delay,size],index) => <span key={index} className={`spark space-star space-star-${index % 3}`} style={{
      left: `${x}%`, top: `${y}%`, width: size, height: size,
      "--spark-delay": `${-(delay * 1.7 + (index % 7))}s`,
      "--spark-duration": `${index % 3 === 0 ? 17 + (index % 4) * 2 : index % 3 === 1 ? 11 + (index % 5) : 6 + (index % 4)}s`,
      "--star-x": `${Math.round((x - 50) * (index % 3 === 2 ? 4.4 : index % 3 === 1 ? 2.8 : 1.7))}px`,
      "--star-y": `${Math.round((y - 50) * (index % 3 === 2 ? 3.4 : index % 3 === 1 ? 2.1 : 1.3))}px`,
    } as CSSProperties} />)}
  </div>;
}
