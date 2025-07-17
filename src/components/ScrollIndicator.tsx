
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ScrollIndicator = () => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2 text-center z-20">
      <p className="text-sm text-foreground/80 mb-4 animate-pulse font-medium">
        Descubre Más
      </p>
      <Button
        variant="outline"
        size="icon"
        onClick={scrollToServices}
        className="rounded-full border-2 border-cyan-400/70 bg-background/30 backdrop-blur-sm hover:bg-cyan-400/20 hover:scale-110 hover:border-cyan-400 transition-all duration-300 animate-bounce shadow-lg hover:shadow-cyan-400/25 w-12 h-12"
      >
        <ChevronDown className="h-5 w-5 text-cyan-400" />
      </Button>
    </div>
  );
};

export default ScrollIndicator;
