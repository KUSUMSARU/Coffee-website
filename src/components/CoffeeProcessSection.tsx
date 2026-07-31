import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/coffeeData';
import { Compass, Flame, Sliders, Coffee, CheckCircle } from 'lucide-react';

export const CoffeeProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-6 h-6" />;
      case 'Flame':
        return <Flame className="w-6 h-6" />;
      case 'Sliders':
        return <Sliders className="w-6 h-6" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6" />;
      default:
        return <Coffee className="w-6 h-6" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-[#2E2E2E] text-white relative overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4A373]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4A373]">
            Artisan Craftsmanship
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            The 4-Step Journey to Perfection
          </h2>
          <p className="text-base sm:text-lg text-white/70 font-light">
            Every cup served at Brew Haven undergoes a meticulous, multi-stage alchemy engineered to extract optimum flavor and aromatic intensity.
          </p>
        </div>

        {/* Desktop Process Timeline Grid */}
        <div className="relative mb-16">
          {/* Animated Connecting Progress Line */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-1 bg-white/10 -translate-y-1/2 z-0">
            <div
              className="h-full bg-[#D4A373] transition-all duration-500 ease-out"
              style={{ width: `${((activeStep - 1) / 3) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step) => {
              const isActive = activeStep === step.step;
              const isPast = activeStep > step.step;

              return (
                <div
                  key={step.step}
                  id={`process-step-card-${step.step}`}
                  onClick={() => setActiveStep(step.step)}
                  className={`glass-card-dark p-6 rounded-3xl cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? 'border-[#D4A373] ring-2 ring-[#D4A373]/30 -translate-y-2 bg-[#3A3A3A]'
                      : 'border-white/10 hover:border-white/30 hover:-translate-y-1'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-base transition-colors ${
                        isActive
                          ? 'bg-[#D4A373] text-[#2E2E2E]'
                          : isPast
                          ? 'bg-[#5E8C61] text-white'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      {getStepIcon(step.iconName)}
                    </div>
                    <span
                      className={`font-serif text-2xl font-bold ${
                        isActive ? 'text-[#D4A373]' : 'text-white/40'
                      }`}
                    >
                      0{step.step}
                    </span>
                  </div>

                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4A373] block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed font-light mb-4">
                    {step.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-white/10">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-white/80">
                        <CheckCircle className={`w-3.5 h-3.5 ${isActive ? 'text-[#D4A373]' : 'text-white/40'}`} />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Detail Focus Banner */}
        <div className="glass-card-dark p-8 rounded-3xl border border-white/15 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs text-[#D4A373] font-semibold uppercase">Currently Inspecting Step 0{activeStep}</span>
            <h4 className="font-serif text-2xl font-bold text-white">
              {PROCESS_STEPS[activeStep - 1].title} — {PROCESS_STEPS[activeStep - 1].subtitle}
            </h4>
            <p className="text-sm text-white/80">
              {PROCESS_STEPS[activeStep - 1].description}
            </p>
          </div>

          <div className="flex gap-3 shrink-0">
            <button
              disabled={activeStep === 1}
              onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
              className="px-4 py-2 rounded-xl bg-white/10 disabled:opacity-40 hover:bg-white/20 text-white text-xs font-semibold"
            >
              ← Previous
            </button>
            <button
              disabled={activeStep === 4}
              onClick={() => setActiveStep((prev) => Math.min(4, prev + 1))}
              className="px-4 py-2 rounded-xl bg-[#D4A373] disabled:opacity-40 hover:bg-[#c39262] text-[#2E2E2E] text-xs font-semibold"
            >
              Next Step →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
