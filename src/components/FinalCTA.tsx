
import { Calendar, ArrowRight, Clock, CheckCircle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContactForm from '@/components/ContactForm';
import LineaSeparadora from './LineaSeparadora';

const FinalCTA = () => {
  return (
    <>
      <div className="gradient-divider"></div>
      <section id="contact" className="py-20 bg-gradient-to-br from-navy-900 via-background to-slate-900 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-violet-500/20 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div>
                    &nbsp;
                </div>
                <div>
                    &nbsp;
                </div>
         <h2
  className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-center"
  style={{ lineHeight: '1.2' }}
>
  Descubre cómo la{' '}
  <strong className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
    IA{' '}
  </strong>
  <br />
  <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
    puede ahorrarte tiempo desde ya
  </span>
</h2>


          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-background/30 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-cyan-400 mb-2">Nos reunimos contigo</h3>
              <p className="text-foreground/70">Sin coste, sin compromiso. Solo hablamos de lo que realmente necesitas.</p>
            </div>
            
            <div className="bg-background/30 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:shadow-xl hover:shadow-violet-400/10 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-violet-500 mb-2">Propuesta clara en 24h</h3>
              <p className="text-foreground/70">Un plan claro, hecho a medida para ti.</p>
            </div>
            
            <div className="bg-background/30 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:shadow-xl hover:shadow-emerald-400/10 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-emerald-400 mb-2">Resultados en días, no meses</h3>
              <p className="text-foreground/70">Empieza a ver mejoras desde los primeros días.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a href="https://cal.com/calexia/30min"
                target="_blank"
                rel="noopener noreferrer"
                >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white px-10 py-4 text-xl border-0 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 glow-effect"
            >
              <Calendar className="mr-3 h-6 w-6" />
              ¡Empieza ya!
              <ArrowRight className="ml-3 h-*-6 w-6" />
            </Button>
            </a>
          </div>

          {/* Contact Form */}
          <div className="mb-12">
            <ContactForm />
          </div>
        </div>
        {/* <LineaSeparadora /> */}

      </section>
    </>
  );
};

export default FinalCTA;
