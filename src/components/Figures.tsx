"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const figures = [
  { name: "Loss landscape", image: "terrain", alt: "A dotted green surface with two peaks and a valley" },
  { name: "Embedding space", image: "clusters", alt: "Three clusters of points in a projected embedding space" },
  { name: "Signal waveform", image: "wave", alt: "Layered waves with varying amplitude" },
];

export default function Figures() {
  const [index, setIndex] = useState(0);
  const figure = figures[index];
  const change = (step: number) => setIndex((i) => (i + step + figures.length) % figures.length);

  return (
    <figure className="figures" aria-label="Machine learning illustrations">
      <div className="plot">
        <Image key={figure.image} src={`/figures/${figure.image}.webp`} alt={figure.alt}
          width={1500} height={1100} loading="eager" unoptimized />
        <div className="registration" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <b>Fig. 0{index + 1}</b> {figure.name}
        </span>
        <div className="flex gap-2">
          <button aria-label="Previous illustration" onClick={() => change(-1)}><ArrowLeft size={16} /></button>
          <button aria-label="Next illustration" onClick={() => change(1)}><ArrowRight size={16} /></button>
        </div>
      </figcaption>
    </figure>
  );
}
