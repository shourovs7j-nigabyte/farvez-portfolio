import type { CSSProperties } from "react";

// Fixed positions keep the server and client render identical.
const sparks = [
  [6, 19, 0, 2], [27, 7, 2.4, 3], [49, 29, 5.1, 2], [76, 13, 1.7, 2],
  [93, 38, 4.2, 3], [15, 58, 6.3, 2], [38, 77, 3.2, 2], [64, 56, .8, 3],
  [85, 84, 5.8, 2], [7, 91, 2.9, 2], [56, 94, 4.7, 2], [96, 66, 1.1, 2],
  ...Array.from({ length: 42 }, (_, i) => [(i * 37 + 13) % 100, (i * 59 + 11) % 100, (i * .73) % 7, i % 7 === 0 ? 3 : 1]),
];

export function SparkBackground() {
  return <div className="spark-background" aria-hidden="true">
    {sparks.map(([x,y,delay,size],index) => <span key={index} className="spark" style={{
      left: `${x}%`, top: `${y}%`, width: size, height: size,
      "--spark-delay": `${-delay}s`, "--spark-duration": `${8 + index % 4}s`,
    } as CSSProperties} />)}
  </div>;
}
