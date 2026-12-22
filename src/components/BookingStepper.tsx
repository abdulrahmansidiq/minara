import React from 'react';
import { useNavigate } from 'react-router-dom';

interface BookingStepperProps {
  currentStep: 1 | 2 | 3;
}

const STEPS = [
  { step: 1 as const, label: 'Detail Perjalanan', path: '/pesan' },
  { step: 2 as const, label: 'Data Penumpang', path: '/penumpang' },
  { step: 3 as const, label: 'Pembayaran', path: '/pembayaran' },
];

export const BookingStepper: React.FC<BookingStepperProps> = ({ currentStep }) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between mb-stack-lg max-w-2xl mx-auto px-2">
      {STEPS.map((item, idx) => {
        const isCompleted = item.step < currentStep;
        const isActive = item.step === currentStep;
        const canClick = item.step < currentStep;

        return (
          <React.Fragment key={item.step}>
            <button
              type="button"
              disabled={!canClick}
              onClick={() => canClick && navigate(item.path)}
              className={`flex flex-col items-center gap-2 transition-all duration-300 ${
                canClick ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
              } ${!isCompleted && !isActive ? 'opacity-50' : ''}`}
            >
              <div
                className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-bold transition-all ${
                  isCompleted
                    ? 'bg-primary text-white shadow-md'
                    : isActive
                    ? 'bg-primary-container text-on-primary-container ring-4 ring-primary/15 shadow-lg'
                    : 'bg-surface-container-highest text-on-surface-variant border border-outline-variant'
                }`}
              >
                {isCompleted ? (
                  <span className="material-symbols-outlined text-[20px]">check</span>
                ) : (
                  item.step
                )}
              </div>
              <span
                className={`font-label-sm text-label-sm whitespace-nowrap ${
                  isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </span>
            </button>

            {idx < STEPS.length - 1 && (
              <div
                className={`flex-1 h-[2px] mx-3 md:mx-4 mb-6 ${
                  item.step < currentStep ? 'bg-primary' : 'bg-outline-variant/50'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
