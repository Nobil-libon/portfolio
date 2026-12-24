"use client";

import { useState } from "react";
import { Waves } from "lucide-react";

// The Python consumer includes the newest observation in its 30-reading window.
const history = [47, 52, 51, 55, 49, 51, 44, 49, 47, 48, 54, 53, 50, 55, 52, 49, 46, 52, 53, 51, 48, 49, 53, 46, 50, 47, 54, 51, 49];
const examples = { Stable: 52, Spike: 78, Drop: 22 };

export function EventStream() {
  const [current, setCurrent] = useState(examples.Spike);
  const readings = [...history, current];
  const mean = readings.reduce((sum, n) => sum + n, 0) / readings.length;
  const deviation = Math.sqrt(readings.reduce((sum, n) => sum + (n - mean) ** 2, 0) / readings.length);
  const score = deviation === 0 ? 0 : (current - mean) / deviation;
  const flagged = Math.abs(score) > 3;
  const y = (value: number) => 90 - value;
  const points = readings.map((n, index) => `${index * 12},${y(n)}`).join(" ");

  return (
    <figure className="diagram stream">
      <figcaption><Waves /> Orders per minute <span>Simulation</span></figcaption>
      <svg viewBox="-5 0 358 80" aria-hidden="true">
        <rect x="0" y={y(mean + 3 * deviation)} width="348" height={6 * deviation} fill="#e8f2eb" />
        <path d={`M0 ${y(mean)}h348`} stroke="#759685" strokeDasharray="4 4" />
        <polyline points={points} stroke="var(--green)" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <circle cx="348" cy={y(current)} r="4.5" stroke="white" strokeWidth="1.5" fill="var(--green)" />
      </svg>
      <div className="reading" aria-live="polite" aria-atomic="true">
        <span>{current} orders/min</span>
        <span>z = {score.toFixed(2)}</span>
        <strong>{flagged ? "Flagged" : "In range"}</strong>
      </div>
      <div className="switch" role="group" aria-label="Simulate order volume">
        {Object.entries(examples).map(([label, value]) => (
          <button key={label} type="button" aria-pressed={current === value} onClick={() => setCurrent(value)}>
            {label}
          </button>
        ))}
      </div>
    </figure>
  );
}
