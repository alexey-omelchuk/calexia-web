type Variant = 'gradient' | 'curve' | 'blur';

interface SectionSeparatorProps {
  variant?: Variant;
  className?: string;
}

const SectionSeparator = ({ variant = 'gradient', className = '' }: SectionSeparatorProps) => {
  const baseColor = '#2b333e';

  if (variant === 'curve') {
    return (
      <div className={`overflow-hidden leading-[0] ${className}`}>
        <svg
          className="relative block w-full h-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39 56.2C194.27 38.8 97.8 8.7 0 0v120h1200V0c-97.8 8.7-194.3 38.8-321.4 56.2C726.5 75 600 75 473.6 56.2z"
            fill={baseColor}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'blur') {
    return (
      <div
        className={`h-12 w-full bg-[${baseColor}]/60 backdrop-blur-md ${className}`}
      />
    );
  }

  // gradient variant
  return (
    <div
      className={`h-16 w-full bg-gradient-to-b from-transparent to-[${baseColor}] ${className}`}
    />
  );
};

export default SectionSeparator;
