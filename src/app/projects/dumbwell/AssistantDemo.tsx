"use client";

import Image from "next/image";
import { useState } from "react";

const steps = [
  { name: "Ask", image: "ask", alt: "Demo Gym’s AI Assistant with suggested questions about membership, fees and policies." },
  { name: "Answer", image: "answer", alt: "The assistant answers a sample annual fee question and cites Fee Structure 2026." },
  { name: "Source", image: "citation", alt: "Opening the citation shows the annual plan excerpt from the test document." },
];

export default function AssistantDemo() {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];

  return (
    <figure className="app-demo">
      <div className="phone">
        <Image src={`/projects/assistant-${step.image}.png`} width={800} height={1660}
          alt={step.alt} loading="eager" unoptimized />
      </div>
      <div className="switch" role="group" aria-label="Assistant walkthrough steps">
        {steps.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={selected === index}
            onClick={() => setSelected(index)}>{name}</button>
        ))}
      </div>
      <figcaption>Flutter app walkthrough · Sample data</figcaption>
      <span className="sr-only" aria-live="polite">{step.alt}</span>
    </figure>
  );
}
