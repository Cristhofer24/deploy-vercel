import { cloneElement, useState } from "react";

export default function Multistep({ steps }: any) {
  const [current, setCurrent] = useState(0);
  const progress = ((current + 1) / steps.length) * 100;

  const handleNext = () => {
    if (current < steps.length - 1) {
      setCurrent(current + 1);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center p-4">
      {/* Progress Bar */}
      <div className="w-full mb-8">
        <div className="relative h-3 bg-quantumGrey rounded-full overflow-hidden">
          <div
            className="absolute h-full bg-greenSpark rounded-full transition-all duration-300 ease-in-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="w-full">
      <div className="relative w-full max-w-6xl">
          {
          
            cloneElement(steps[current], { onNext: handleNext })
          }
        </div>
      </div>

    </div>
  );
}
