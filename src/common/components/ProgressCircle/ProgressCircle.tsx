import * as React from "react";

import { IProgressCircle } from "./IProgressCircle";
import styles from "./ProgressCircle.module.scss";

const ProgressCircle: React.FC<IProgressCircle> = ({ maximum, progress }) => {
  const size = 100;
  const strokeWidth = 15;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  let ratio = 0;
  if (progress && maximum) ratio = progress / maximum;
  let offset = circumference;
  if (ratio > 1) offset -= circumference;
  else offset -= ratio * circumference;

  let color;
  if (ratio < 0.5)
    color = `rgb(${255 * ratio * 2}, ${Math.round((1 - ratio) * 255)}, 0)`;
  else color = `rgb(255, ${Math.round((1 - ratio) * 255)}, 0)`;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      preserveAspectRatio="xMidYMid meet"
      className={styles.progressCircle}
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        stroke="lightgray"
        strokeWidth={strokeWidth}
        fill="none"
      />
      {ratio !== 0 && (
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      )}
      <text
        x={center}
        y={center}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="2rem"
        fill="black"
      >
        {ratio === 0 ? "-" : (ratio * 100).toFixed(0)}%
      </text>
    </svg>
  );
};

export default ProgressCircle;
