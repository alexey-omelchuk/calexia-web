import { useState, useEffect, useRef  } from 'react';
import { CheckCircle, Check, Ear, FileText, Rocket, Code, TrendingUp } from 'lucide-react';

import LineaSeparadora from './LineaSeparadora';

const HowWeWork = () => {
  const [activeStep, setActiveStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const ticking = useRef(false);

  const steps = [
    {
      icon: Ear,
      title: '1. Te escuchamos primero',
      description: [
        'Hablamos contigo para entender cómo funciona tu negocio y detectar oportunidades reales y rentables de automatización.',
        'Antes de la reunión, ya habremos estudiado tu caso en detalle con la información que nos proporcionaste, para llegar preparados y aprovechar cada minuto.',
      ],
    },
    {
      icon: CheckCircle,
      title: '2. Si la IA no es la solución, te lo diremos',
      description: [
        'Transparencia total desde el primer momento: no te vendemos humo ni soluciones que no necesitas. Solo implementamos lo que realmente impulsa tu negocio.',
      ],
    },
    {
      icon: FileText,
      title: '3. Te presentamos una propuesta a medida',
      description: [
        'Plan claro y transparente, totalmente adaptado a ti, con tiempos concretos y un enfoque probado que garantiza soluciones efectivas para tu negocio.',
      ],
    },
    {
      icon: Rocket,
      title: '4. Infraestructura lista en la primera semana',
      description: [
        'Preparamos toda la base técnica para que empieces a avanzar sin obstáculos ni demoras desde el primer día. Con una arquitectura sólida y soporte continuo para que nada frene tu crecimiento.'
      ],
    },
    {
      icon: Code,
      title: '5. Desarrollo, pruebas y ajustes reales',
      description: [
        'En 1–2 semanas accedes a versiones funcionales. Testeamos sin parar para asegurar calidad y evitar errores, y ajustamos todo contigo hasta dejarlo perfecto, a tu gusto y medida.',
      ],
    },
    {
      icon: TrendingUp,
      title: '6. Seguimiento y evolución continua',
      description: [
        'Recibes reportes periódicos con mejoras implementadas, actualizaciones constantes y nuevas oportunidades identificadas para que tu negocio esté siempre un paso por delante de la competencia.',
      ],
    },
  ];

//   useEffect(() => {
//     const handleScroll = () => {
//       const section = document.getElementById('how-we-work');
//       if (section) {
//         const rect = section.getBoundingClientRect();
//         const sectionHeight = rect.height;
//         const scrollProgress = Math.max(
//           0,
//           Math.min(1, (window.innerHeight - rect.top) / (sectionHeight * 0.8))
//         );
//         const newActiveStep = Math.floor(scrollProgress * steps.length);
//         setActiveStep(Math.min(Math.max(0, newActiveStep), steps.length - 1));
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll(); // Initial check
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, [steps.length]);
useEffect(() => {
  const handleScroll = () => {
    const section = document.getElementById('how-we-work');
    if (section) {
      const rect = section.getBoundingClientRect();
      const sectionHeight = rect.height;

      // Punto vertical desde donde medir el progreso (más arriba que el centro)
      const viewportReference = window.innerHeight * 0.4; // 25% desde arriba del viewport

      // Calculamos el progreso relativo a ese punto
      let progress = (viewportReference - rect.top) / sectionHeight * 1;

      // Limitar entre 0 y 1
      progress = Math.min(Math.max(progress, 0), 1);

      setProgress(progress);

      // Actualizar paso activo
      const newActiveStep = Math.floor(progress * steps.length);
      setActiveStep(Math.min(Math.max(0, newActiveStep), steps.length - 1));
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  return () => window.removeEventListener('scroll', handleScroll);
}, [steps.length]);



  return (
    <>
      <div className="gradient-divider"></div>
      
      <section
        id="how-we-work"
        className="py-20 bg-gradient-to-b from-slate-800/50 to-background relative"
      >
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div>&nbsp;</div>
            <div>&nbsp;</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-snug w-full">
              Cómo llevamos tu proyecto de{' '}
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
                Idea a Realidad
              </span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-md sm:max-w-2xl mx-auto leading-relaxed text-center">
              Un proceso claro, rápido y sin promesas vacías
            </p>
          </div>

          <div className="relative">
            {/* Línea vertical visible en móvil y desktop */}
            <div
              className="
                absolute
                left-4
                md:left-1/2
                transform
                md:-translate-x-1/2
                h-full
                w-1.5
                bg-gradient-to-b from-slate-600 to-slate-600
                rounded-md  
              "
            >
              {/* <div
                className="w-full bg-gradient-to-b from-cyan-400 via-violet-500 to-emerald-400 rounded-full transition-all duration-1000 ease-out"
                style={{
                  height: `${Math.min(
                    100,
                    ((activeStep + 1) / steps.length) * 100
                  )}%`,
                }}
              ></div> */}
              <div
  className="timeline-line-dot timeline-line-progress"
                // className="timeline-line-progress"
  style={{
    // transform: `scaleY(${progress})`,
    top: `${progress * 0.1}%`,
    transform: `scaleY(${progress})`,
  }}
></div>

            </div>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`
                  flex flex-col md:flex-row items-center md:items-start
                  ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}
                  transition-all duration-700
                  ${activeStep >= index ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-8'}
                `}
                >
                  {/* Timeline dot – top center in mobile, side center in desktop */}
                  <div className="flex md:hidden items-center justify-center mb-4">
                    <div
                      className={`w-8 h-8 bg-background border-4 rounded-full z-10 relative transition-all duration-500 ${
                        activeStep >= index
                          ? 'border-cyan-400 scale-110'
                          : 'border-slate-600'
                      }`}
                    >
                      {activeStep >= index && (
                        // <CheckCircle className="h-4 w-4 text-cyan-400 mx-auto mt-1" />
                         <Check className="h-7 w-50 text-cyan-400" />
                      )}
                    </div>
                  </div>

                  {/* Card content */}
                  <div
                    className={`flex-1 w-full ${
                      index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <div
                      className={`bg-background/50 backdrop-blur-sm border rounded-2xl p-6 transition-all duration-500
                      ${
                        activeStep >= index
                          ? 'border-cyan-400/50 shadow-xl shadow-cyan-400/10 scale-105'
                          : 'border-border/50 hover:shadow-lg hover:shadow-cyan-400/5 hover:scale-102'
                      }`}
                    >
                      <div className="flex items-center mb-4">
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 transition-all duration-500 ${
                            activeStep >= index
                              ? 'bg-gradient-to-r from-cyan-400 to-violet-500 scale-110'
                              : 'bg-slate-700'
                          }`}
                          style={{ aspectRatio: '1 / 1' }}
                        >
                          <step.icon className="h-6 w-6 text-white" />
                        </div>
                        <h3
                          className={`text-xl font-bold transition-colors duration-300 ${
                            activeStep >= index ? 'text-cyan-400' : 'text-foreground'
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                      <div
                        className="text-foreground/70 leading-relaxed"
                        style={{ lineHeight: '1.6', paddingBottom: '0.5rem' }}
                      >
                        {step.description.map((paragraph, idx) => (
                          <p key={idx} className={idx < step.description.length - 1 ? 'mb-4' : ''}>
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Desktop timeline dot */}
                  <div
                    className={`hidden md:flex items-center justify-center w-8 h-8 bg-background border-4 rounded-full z-10 relative transition-all duration-500 ${
                      activeStep >= index ? 'border-cyan-400 scale-125' : 'border-slate-600'
                    }`}
                  >
                    {activeStep >= index && (
                      <CheckCircle className="mt-3 mb-2 h-6 w-6 text-cyan-400 animate-scale-in" />
                    )}
                  </div>

                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* <LineaSeparadora /> */}
      </section>
    </>
  );
};

export default HowWeWork;
