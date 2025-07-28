import { MessageSquare, Globe, Workflow, Phone, Instagram } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import LineaSeparadora from './LineaSeparadora';

const Services = () => {
  const services = [
    {
      icon: MessageSquare,
      title: 'Chatbots personalizados',
      description: [
        'Conectamos WhatsApp, Slack, email y formularios con tus sistemas internos (CRM, ERP, bases de datos, calendarios, etc.).',
        'Tu asistente con IA gestiona los mensajes de forma automática, respone preguntas frecuentes, agenda citas, envía y actualiza datos sin intervención humana.',
        'Tus clientes reciben atención inmediata y tu equipo se libera del trabajo repetitivo y se centra en lo que realmente importa.',
      ],
      gradient: 'from-cyan-400 to-blue-700',
      image: '/images/webp/asistentes-ia2.webp',
      alt: 'Asistente con inteligencia artificial automatiza comunicación en WhatsApp, Slack y email',
    },
    {
      icon: Phone,
      title: 'Asistentes de voz que realmente entienden y actúan',
      description: [
        'Creamos asistentes conversacionales por voz que atienden, entienden y ejecutan.',
        'Pueden recibir llamadas, consultar bases de datos, registrar reservas, dar información personalizada y actualizar tus sistemas en tiempo real, todo con lenguaje natural y sin demoras.',
        'Funcionan como una extensión inteligente de tu equipo, 24/7, sin perder profesionalismo ni eficiencia.',
      ],
      gradient: 'from-cyan-400 to-violet-500',
      image: '/images/webp/llamada-ia.webp',
      alt: 'Asistentes de voz inteligentes que entienden y ejecutan tareas automatizadas 24/7',
    },
    {
      icon: Workflow,
      title: 'Procesos sin cuellos de botella',
      description: [
        'Convertimos tareas repetitivas en flujos automáticos: validación de datos, asignación de tareas, generación de informes, seguimientos y más.',
        'Procesamos datos entrantes como currículums, interpretando y organizando los datos de forma eficaz.',
        'Menos errores, más agilidad y más rendimiento sin necesidad de ampliar tu equipo. Céntrate en lo estratégico mientras la IA se ocupa del resto.',
      ],
      gradient: 'from-emerald-400 to-green-900',
      image: '/images/webp/saaas.webp',
      alt: 'Automatización de procesos empresariales para eliminar cuellos de botella con IA',
    },
    {
      icon: Instagram,
      title: 'Gestión de Redes Sociales y Avatares con IA',
      description: [
        'Gestionamos tu presencia en redes sociales sin que tengas que estar pendiente.',
        'La IA crea y publica contenido personalizado adaptándolo a tu audiencia, además de responder a mensajes y comentarios con total naturalidad.',
        'Incluso integramos avatares digitales hiperrealistas que hablan, gesticulan y actúan como un humano real reforzando tu marca con una presencia constante y profesional.',
      ],
      gradient: 'from-pink-400 to-indigo-600',
      image: '/images/webp/social-media-ia.webp',
      alt: 'Gestión automática de redes sociales y avatares digitales con inteligencia artificial',
    },
    {
      icon: Globe,
      title: 'Sitios web que hacen más que verse bien',
      description: [
        'Diseñamos webs que no solo impactan visualmente, sino que también generan resultados.',
        'Son rápidas, seguras, optimizados para SEO y diseñados para posicionarte tanto en Google como en asistentes con IA como ChatGPT, Perplexity, Copilot, entre otros.',
        'Además, integran funciones inteligentes como formularios dinámicos, chats, y funciones que convierten cada visita en una oportunidad.',
      ],
      gradient: 'from-violet-500 to-purple-900',
      image: '/images/webp/webs.webp',
      alt: 'Sitios web rápidos, seguros y optimizados para SEO e inteligencia artificial',
    },
  ];

  const hasFiveServices = services.length === 5;

  return (
    <>
      <LineaSeparadora />
      <section id="services" className="py-32 bg-gradient-to-b from-background to-slate-800/50 relative">
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="max-w-8xl mx-auto px-8 sm:px-12 lg:px-10 relative z-10">
          <div className="text-center mb-24">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-8"
              style={{ lineHeight: '1.3' }}
            >
              Haz que tu empresa trabaje con{' '}
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
                Inteligencia Artificial
              </span>
            </h2>
            <p
              className="text-xl text-foreground/70 max-w-4xl mx-auto leading-relaxed"
              style={{ lineHeight: '1.8' }}
            >
              Creamos automatizaciones a tu medida para que tu negocio funcione con más agilidad, menos esfuerzo y sin límites técnicos.
            </p>
            <p
              className="text-xl text-foreground/70 max-w-4xl mx-auto leading-relaxed pt-4"
              style={{ lineHeight: '1.8' }}
            >
              <b>
                <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
                  Descubre qué procesos puedes automatizar con solo contarnos cómo trabajas.
                </span>
              </b>
              <b>
                <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
                  Nosotros hacemos que la IA se encargue por ti.
                </span>
              </b>
            </p>
          </div>

          {hasFiveServices ? (
            // 5 columnas, a menos de 1500px baja a 3 columnas
            // <div className="grid grid-cols-1 sm:grid-cols-3 max-1500:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 min-1080-max-1500:grid-cols-3 max-1500:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-6">

              {services.map((service, index) => (
                <Card
                  key={index}
                  className="border border-border/40 bg-background/40 backdrop-blur-md hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300 hover:scale-[1.02] group h-full flex flex-col"
                >
                  <div className="aspect-[2/3] min-h-[450px] max-h-[180vh] sm:min-h-[180px] sm:max-h-[55vh] overflow-hidden rounded-t-xl bg-transparent flex items-center justify-center mx-auto">
                    <img
                      src={service.image}
                      alt={service.alt}
                      title={service.alt}
                      loading="lazy"
                      className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <CardHeader className="px-8 pt-6 pb-4">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${service.gradient} flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle
                        className="text-xl font-bold text-foreground group-hover:text-cyan-400 transition-colors duration-300"
                        style={{ lineHeight: '1.3' }}
                      >
                        {service.title}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent className="px-8 pb-6 pt-0 flex flex-col flex-1">
                    <div className="space-y-6 flex-grow">
                      {service.description.map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-base text-foreground/70 leading-relaxed"
                          style={{ lineHeight: '1.8' }}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <div className="mt-8 flex justify-center">
                      <a href="https://cal.com/calexia/30min" target="_blank" rel="noopener noreferrer">
                        <Button className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white border-0 hover:scale-105 transition-all duration-300">
                          Agendar Ya
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <>
              {/* 3 servicios arriba */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
                {services.slice(0, 3).map((service, index) => (
                  <Card
                    key={index}
                    className="border border-border/40 bg-background/40 backdrop-blur-md hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300 hover:scale-[1.02] group h-full flex flex-col"
                  >
                    <div className="aspect-[2/3] min-h-[450px] max-h-[180vh] sm:min-h-[180px] sm:max-h-[55vh] overflow-hidden rounded-t-xl bg-transparent flex items-center justify-center mx-auto">
                      <img
                        src={service.image}
                        alt={service.alt}
                        title={service.alt}
                        loading="lazy"
                        className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <CardHeader className="px-8 pt-6 pb-4">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${service.gradient} flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        >
                          <service.icon className="h-8 w-8 text-white" />
                        </div>
                        <CardTitle
                          className="text-xl font-bold text-foreground group-hover:text-cyan-400 transition-colors duration-300"
                          style={{ lineHeight: '1.3' }}
                        >
                          {service.title}
                        </CardTitle>
                      </div>
                    </CardHeader>

                    <CardContent className="px-8 pb-6 pt-0 flex flex-col flex-1">
                      <div className="space-y-6 flex-grow">
                        {service.description.map((paragraph, i) => (
                          <p
                            key={i}
                            className="text-base text-foreground/70 leading-relaxed"
                            style={{ lineHeight: '1.8' }}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                      <div className="mt-8 flex justify-center">
                        <a href="https://cal.com/calexia/30min" target="_blank" rel="noopener noreferrer">
                          <Button className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white border-0 hover:scale-105 transition-all duration-300">
                            Agendar Ya
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* 2 servicios abajo centrados */}
              {/* <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-8"></div> */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-[700px] mx-auto">
                {services.slice(3).map((service, index) => (
                    <Card
                    key={index + 3}
                    className="max-w-[320px] mx-auto border border-border/40 bg-background/40 backdrop-blur-md hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300 hover:scale-[1.02] group h-full flex flex-col"
                    >
                    <div className="aspect-[2/3] min-h-[450px] max-h-[180vh] sm:min-h-[180px] sm:max-h-[55vh] overflow-hidden rounded-t-xl bg-transparent flex items-center justify-center mx-auto">
                        <img
                        src={service.image}
                        alt={service.alt}
                        title={service.alt}
                        loading="lazy"
                        className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>

                    <CardHeader className="px-8 pt-6 pb-4">
                        <div className="flex items-center space-x-4">
                        <div
                            className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${service.gradient} flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        >
                            <service.icon className="h-8 w-8 text-white" />
                        </div>
                        <CardTitle
                            className="text-xl font-bold text-foreground group-hover:text-cyan-400 transition-colors duration-300"
                            style={{ lineHeight: '1.3' }}
                        >
                            {service.title}
                        </CardTitle>
                        </div>
                    </CardHeader>

                    <CardContent className="px-8 pb-6 pt-0 flex flex-col flex-1">
                        <div className="space-y-6 flex-grow">
                        {service.description.map((paragraph, i) => (
                            <p
                            key={i}
                            className="text-base text-foreground/70 leading-relaxed"
                            style={{ lineHeight: '1.8' }}
                            >
                            {paragraph}
                            </p>
                        ))}
                        </div>
                        <div className="mt-8 flex justify-center">
                        <a href="https://cal.com/calexia/30min" target="_blank" rel="noopener noreferrer">
                            <Button className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white border-0 hover:scale-105 transition-all duration-300">
                            Agendar Ya
                            </Button>
                        </a>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>

            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Services;
