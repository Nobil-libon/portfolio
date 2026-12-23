import { Waves } from "lucide-react";

export function EventStream() {
  return (
    <figure className="diagram stream">
      <figcaption><Waves /> Event stream <span>Example</span></figcaption>
      <svg viewBox="0 0 460 194" role="img" aria-label="Example event stream with two outliers above the threshold">
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop stopColor="#298960" stopOpacity=".25" />
            <stop offset="1" stopColor="#298960" stopOpacity="0" />
          </linearGradient>
          <path id="signal" d="M0 145 14 132 21 139 35 130 42 147 55 136 68 143 80 122 90 129 101 104 113 35 124 109 134 130 145 124 161 142 175 134 187 151 201 129 217 144 232 118 242 138 253 129 266 142 278 132 287 138 299 124 309 139 320 110 335 12 347 91 363 137 371 128 382 140 391 135 397 149 411 131 426 144 441 121 450 137 460 130" />
        </defs>
        <path stroke="#e4e8e4" d="M0 30H460M0 78H460M0 126H460M0 174H460" />
        <path stroke="#808a83" strokeDasharray="5 5" d="M0 78H460" />
        <use href="#signal" stroke="var(--green)" strokeWidth="2.5" fill="url(#area)" strokeLinejoin="round" />
        <g fill="var(--green)" stroke="white" strokeWidth="3">
          <circle cx="113" cy="35" r="7" /><circle cx="335" cy="12" r="7" />
        </g>
      </svg>
      <div className="legend"><span>Outlier</span><span>Threshold</span></div>
    </figure>
  );
}
