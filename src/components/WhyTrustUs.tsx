
import { CheckCircle, Zap, Heart, Target, Users, Shield, Bot, MessageCircle, Cog, Replace, Search, GlassWater } from 'lucide-react';
import LineaSeparadora from './LineaSeparadora';

const WhyTrustUs = () => {
  const features = [
    {
      icon: Replace,
      title: 'Personalización real, no plantillas',
      description: 'Muchos venden "IA" pero solo usan plantillas. Nosotros en cada proceso que automatizamos está diseñado exclusivamente para tu negocio. Nada enlatado, todo hecho a medida.'
    },
    {
      icon: Cog,
      title: 'La IA que se adapta a ti, no al revés',
      description: 'No te pedimos que te adaptes a una plataforma nueva. Adaptamos la IA a lo que ya usas: CRM, ERP, Notion, Excel, lo que sea. Así, tu equipo no pierde tiempo aprendiendo nuevas herramientas.'
    },
    {
      icon: Zap,
      title: 'Implementación rápida, sin sacrificar calidad',
      description: 'Desde la primera semana estarás en marcha. Pocos días después, verás resultados. Nos movemos rápido, pero cuidando cada detalle. Así es como trabajamos.'
    },
    {
      icon: GlassWater,
      title: 'Transparencia ante todo',
      description: 'Te hablamos claro. Sin tecnicismos innecesarios ni palabras vacías. Solo avances reales, contados como debe ser.'
    }
  ];

  return (
    <>
      <div className="gradient-divider"></div>
      <section id="why-trust-us" className="py-20 bg-gradient-to-b from-slate-800/50 to-background relative">
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
                <div>
                    &nbsp;
                </div>
                <div>
                    &nbsp;
                </div>
           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ lineHeight: '1.3' }}>
  ¿Por qué  <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent font-bold text-glow">CALEXIA</span>{' '}
  <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent font-bold text-glow">
     Destaca Frente a la Competencia?
  </span>
</h2>
<p className="text-xl text-foreground/70 max-w-4xl mx-auto leading-relaxed mb-8" style={{ lineHeight: '1.7', paddingBottom: '1rem' }}>
  Porque no venimos a hacer lo mismo que todos.
 
  En <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent font-bold text-glow">CALEXIA</span> no ofrecemos servicios de IA como moda, ni te dejamos solo con una herramienta.  
  <div></div> 
<strong>Creamos sistemas inteligentes que ahorran horas de trabajo semanales, multiplican tu eficiencia y se adaptan a tu negocio al milímetro.  
</strong>
  
</p>
            </div>
    
            {/* Features grid */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center group bg-background/30 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center mb-6">
                  <div className="text-3xl mr-4 group-hover:scale-110 transition-transform duration-300">
                    {/* {feature.emoji} */}
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-cyan-400 transition-colors duration-300" style={{ lineHeight: '1.3' }}>
                  {feature.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed" style={{ lineHeight: '1.7', paddingBottom: '0.5rem' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div id="behind">
            &nbsp;
          </div>
          <div>
            &nbsp;
          </div>
          <div>
            &nbsp;
          </div>
          <div>
            &nbsp;
          </div>

<div className="bg-background/50 backdrop-blur-sm border border-border/50 rounded-3xl p-8 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300">
  <div className="text-center mb-8">
    <h2 className="text-2xl font-bold text-foreground mb-4" style={{ lineHeight: '1.3' }}>
      <Users className="inline-block h-8 w-8 text-cyan-400 mr-3" />
      ¿Quién está detrás de <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent font-bold text-glow">CALEXIA</span>?
    </h2>

    <div className="text-center md:text-justify text-lg text-foreground/80 leading-relaxed mb-6 space-y-4" style={{ lineHeight: '1.7', paddingBottom: '0.5rem' }}>
      <div>
        Somos un <strong className="font-bold text-foreground">equipo especializado en inteligencia artificial y automatización,</strong> dedicado a transformar empresas con soluciones tecnológicas que realmente funcionan.
      </div>
      <div className="font-bold text-foreground">
        Nuestra misión es clara: liberar a los equipos de tareas repetitivas, optimizar procesos clave y potenciar el crecimiento sostenible mediante sistemas personalizados.
      </div>
      <div>
        En <strong className="font-bold text-foreground">CALEXIA,</strong> no creemos en soluciones genéricas ni promesas vacías. <strong className="font-bold text-foreground">Escuchamos con atención, entendemos las necesidades únicas de tu negocio y diseñamos sistemas inteligentes que se integran perfectamente en tu día a día.</strong> Sin tonterías ni palabras técnicas: solo resultados medibles y sostenibles.
      </div>
      <div>
        Además, ofrecemos un <strong className="font-bold text-foreground">acompañamiento continuo para que nunca estés solo en el proceso.</strong> Te apoyamos en cada etapa, asegurando una transición sencilla y exitosa.
      </div>
      <div>
        <strong className="font-bold text-foreground">Si quieres transformar tu empresa con inteligencia artificial práctica y efectiva, estamos listos para ayudarte. Contáctanos y demos el primer paso juntos.</strong>
      </div>
    </div>
  </div>

  <div className="flex items-center justify-center">
    <div className="flex items-center bg-gradient-to-r from-cyan-400/20 to-violet-500/20 rounded-full px-6 py-3 border border-cyan-400/30">
      <CheckCircle className="h-5 w-5 text-cyan-400 mr-3" />
      <span className="text-lg font-semibold text-foreground">
        Porque no se trata solo de implementar IA porque esté de moda — se trata de hacerlo bien.
      </span>
    </div>
  </div>
</div>

        </div>
            {/* <LineaSeparadora /> */}

      </section>
    </>
  );
};

export default WhyTrustUs;
