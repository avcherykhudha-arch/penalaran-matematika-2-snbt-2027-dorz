import React from 'react';

type EnergyVariant = 'stimulus' | 'question' | 'formal' | 'kilat';

interface EnergyCardProps {
  variant: EnergyVariant;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
}

const VARIANT_CLASS: Record<EnergyVariant, string> = {
  stimulus: 'energy-frame energy-frame-stimulus',
  question: 'energy-frame energy-frame-question',
  formal: 'energy-frame energy-frame-formal',
  kilat: 'energy-frame energy-frame-kilat',
};

export const EnergyCard: React.FC<EnergyCardProps> = ({
  variant,
  children,
  className = '',
  innerClassName = '',
  id,
}) => {
  return (
    <div id={id} className={`${VARIANT_CLASS[variant]} ${className}`}>
      <span className="energy-beam-top" aria-hidden="true" />
      <span className="energy-beam-bottom" aria-hidden="true" />
      <div className={`energy-inner ${innerClassName}`}>{children}</div>
    </div>
  );
};
