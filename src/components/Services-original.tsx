import { MessageSquare, Globe, Workflow, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LineaSeparadora from './LineaSeparadora';

const Services = () => {
  const services = [
    {
      icon: MessageSquare,
      title: 'Chatbots personalizados',
      description: [
        'WhatsApp, Slack, email, formularios… conectamos todos tus canales de contacto con tus sistemas internos (CRM, ERP, bases de datos, calendarios, etc.).',
'Tu asistente con IA gestiona mensajes entrantes de forma automática y continua: responde consultas frecuentes, agenda citas, envía archivos, registra datos y actualiza información sin intervención humana.',
        'Tus clientes reciben atención inmediata y tu equipo gana tiempo para enfocarse en lo que realmente importa.',
      ],
      gradient: 'from-cyan-400 to-blue-700',
    },
    {
      icon: Globe,
      title: 'Sitios web que hacen más que verse bien',
      description: [
        'Creamos sitios que no solo impactan visualmente, sino que también convierten y trabajan por ti.',
'Son rápidos, seguros, optimizados para SEO y diseñados para posicionarte tanto en buscadores tradicionales como en asistentes con IA (Google, ChatGPT, Perplexity, etc.).',
'Además, integran funciones inteligentes como formularios dinámicos, chats asistidos y más.'
      ],
      gradient: 'from-violet-500 to-purple-900',
    },
    {
      icon: Workflow,
      title: 'Procesos sin cuellos de botella con IA',
      description: [
        'Detectamos tareas repetitivas y cuellos de botella en tu operación y las convertimos en flujos automáticos.',
'Desde validaciones de datos hasta asignación de tareas o reportes automatizados, nuestras soluciones eliminan errores, reducen tiempos y escalan contigo sin necesidad de ampliar tu equipo.',

'Más velocidad, menos errores y total enfoque en lo estratégico.'


      ],
      gradient: 'from-emerald-400 to-green-900',
    },
    {
      icon: Phone,
      title: 'Asistentes de voz que realmente entienden y actúan',
      description: [
        'Creamos asistentes conversacionales por voz que atienden, entienden y ejecutan.',
'Pueden recibir llamadas, consultar bases de datos, registrar reservas, dar información personalizada y actualizar tus sistemas en tiempo real, todo con lenguaje natural y sin demoras.',

'Funcionan como una extensión inteligente de tu equipo, 24/7, sin perder profesionalismo ni eficiencia.'
      ],
      gradient: 'from-cyan-400 to-violet-500',
    },
  ];

  return (
    <>
      <div className="gradient-divider"></div>
      <section id="services" className="py-20 bg-gradient-to-b from-background to-slate-800/50 relative">
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div>&nbsp;</div>
            <div>&nbsp;</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ lineHeight: '1.3' }}>
              Haz que tu empresa trabaje con 
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
                Inteligencia Artificial
              </span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-4xl mx-auto leading-relaxed" style={{ lineHeight: '1.7', paddingBottom: '1rem' }}>
              Creamos automatizaciones a tu medida para que tu negocio funcione con más agilidad, menos esfuerzo y sin límites técnicos.
            </p>
            <p className="text-xl text-foreground/70 max-w-4xl mx-auto leading-relaxed" style={{ lineHeight: '1.7', paddingBottom: '1rem' }}>
              <b>
                <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
                  Descubre qué procesos puedes automatizar con solo contarnos cómo trabajas.
                  <p>Nosotros hacemos que la IA se encargue por ti.</p>
                </span>
              </b>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-2 border-border/50 bg-background/50 backdrop-blur-sm hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300 hover:scale-105 group"
              >
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="text-3xl mr-4 group-hover:scale-110 transition-transform duration-300"></div>
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <CardTitle
                    className="text-xl font-bold text-foreground group-hover:text-cyan-400 transition-colors duration-300"
                    style={{ lineHeight: '1.3' }}
                  >
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-foreground/70 leading-relaxed space-y-4" style={{ lineHeight: '1.7' }}>
                    {service.description.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <LineaSeparadora />
      </section>
    </>
  );
};

export default Services;
