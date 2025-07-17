
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Brain, Zap, Bot, Cpu, Cloud, Check, Puzzle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleField from '@/components/ParticleField';
import ScrollIndicator from '@/components/ScrollIndicator';
import HoverCursor from '@/components/HoverCursor';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 20,
          y: (e.clientY - rect.top - rect.height / 2) / 20,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const orbitIcons = [
    { Icon: Brain, delay: 0, angle: 0 },
    { Icon: Zap, delay: 1, angle: 72 },
    { Icon: Bot, delay: 2, angle: 144 },
    { Icon: Cpu, delay: 3, angle: 216 },
    { Icon: Cloud, delay: 4, angle: 288 },
  ];

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-navy-900 via-background to-slate-900 grid-pattern"
    >
      <ParticleField />
      <HoverCursor containerRef={heroRef} />
      
      {/* Animated grid overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      {/* Ambient glow effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-violet-500/20 rounded-full blur-3xl animate-pulse-glow"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2 bg-background/20 backdrop-blur-sm border border-cyan-400/30 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium animate-slide-in-top hover:bg-cyan-400/10 transition-all duration-300">
              <Sparkles className="h-4 w-4 animate-pulse" />
              
              <a href="#contact"><span>Potencia tu negocio con IA</span></a>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight animate-slide-in-top" style={{ lineHeight: '1.2' }}>
            Transformamos Tu Negocio con{' '}
            <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
              Inteligencia Artificial
            </span>
          </h1>
          
<p
  className="text-xl text-foreground/70 mb-8 max-w-4xl mx-auto leading-relaxed animate-slide-in-top"
  style={{ lineHeight: '1.7', paddingBottom: '1rem' }}
>
  Deja de perder tiempo en lo que una máquina puede hacerlo{' '}
  <strong>
    <span
      className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow font-bold"
      style={{ display: 'inline-block' }}
    >
      mejor, más rápido y sin errores. 
    </span>
    </strong>
  &nbsp;Automatiza y delega tareas repetitivas con soluciones IA hechas a medida para escalar, ahorrar tiempo y obtener mejores resultados sin saber de tecnología.
</p>


          {/* Benefits */}
        
            {/* <div className="flex flex-wrap justify-center gap-6 mb-16 max-w-6xl mx-auto px-4 animate-slide-in-top"> */}
                <div className="flex flex-wrap justify-center gap-6 mb-16 w-full px-100 overflow-x-auto animate-slide-in-top">


        <div className="flex items-center text-emerald-400 text-lg font-semibold bg-background/20 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-400/30">
            <Check className="h-5 w-5 mr-2" />
            Ahorra horas desde el día 1
        </div>
        <div className="flex items-center text-cyan-400 text-lg font-semibold bg-background/20 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-400/30">
            <Check className="h-5 w-5 mr-2" />
            Escala tu negocio sin contratar más personal
        </div>
        <div className="flex items-center text-violet-500 text-lg font-semibold bg-background/20 backdrop-blur-sm px-4 py-2 rounded-full border border-violet-500/30">
            <Check className="h-5 w-5 mr-2" />
            100% personalizado, sin barreras técnicas
        </div>
        </div>

          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-in-top">
            <Button 
              size="lg" 
              onClick={scrollToServices}
              className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white px-8 py-3 text-lg border-0 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300"
            >
              Explora Nuestras Soluciones
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={scrollToContact}
              className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 backdrop-blur-sm px-8 py-3 text-lg hover:scale-105 transition-all duration-300"
            >
              Empieza a Automatizar Ahora
            </Button>
          </div>

          {/* 3D Central Element with Orbiting Icons */}
          <div className="relative flex justify-center mb-16">
            <div 
              className="relative w-48 h-48 flex items-center justify-center"
              style={{
                transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              {/* Central logo/icon */}
              <div className="w-32 h-32 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-3xl flex items-center justify-center glow-effect hover:scale-110 transition-all duration-300 animate-float">
                <Bot className="h-16 w-16 text-white" />
              </div>

              {/* Orbiting icons with continuous rotation */}
              {orbitIcons.map(({ Icon, delay, angle }, index) => (
                <div
                  key={index}
                  className="absolute w-8 h-8 bg-background/80 backdrop-blur-sm border border-emerald-400/50 rounded-lg flex items-center justify-center"
                  style={{
                    animation: `orbit 20s linear infinite`,
                    animationDelay: `${delay * -4}s`,
                    transformOrigin: 'center',
                  }}
                >
                  <Icon className="h-4 w-4 text-emerald-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* New KPIs Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-violet-500/20 rounded-3xl blur-3xl"></div>
          <div className="relative bg-background/40 backdrop-blur-md border border-border/50 rounded-3xl p-8 shadow-2xl hover:shadow-cyan-400/10 transition-all duration-500">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center group">
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Puzzle className="h-8 w-8 text-black dark:text-white mx-auto" />
                </div>
                <div className="text-lg font-bold text-cyan-400 mb-2">100% personalizable</div>
                <div className="text-foreground/60 text-sm">Adaptado a tu negocio, sin límites</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Bot className="h-8 w-8 text-black dark:text-white mx-auto" />
                </div>
                <div className="text-lg font-bold text-violet-500 mb-2">IA 24/7</div>
                <div className="text-foreground/60 text-sm">Trabajan para ti sin pausas ni excusas</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="h-8 w-8 text-black dark:text-white mx-auto" />
                </div>
                <div className="text-lg font-bold text-emerald-400 mb-2">Soporte real</div>
                <div className="text-foreground/60 text-sm">Personas que te responden, no bots</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-8 w-8 text-black dark:text-white mx-auto" />
                </div>
                <div className="text-lg font-bold text-cyan-400 mb-2">Implementación rápida</div>
                <div className="text-foreground/60 text-sm">Tu solución, en semanas, no en meses</div>
              </div>
            </div>
          </div>
        </div>
      </div>
              <div></div><div></div><div></div>
      <ScrollIndicator />
    </section>
  );
};

export default Hero;
