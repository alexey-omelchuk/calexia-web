
import { Shield, Clock, Users, Rocket, Bot } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: 'Seguridad Garantizada',
      description: 'Todas nuestras soluciones cumplen con los más altos estándares de seguridad y privacidad de datos.'
    },
    {
      icon: Clock,
      title: 'Implementación Rápida',
      description: 'Metodología ágil que permite desplegar soluciones de IA en tiempo récord sin comprometer la calidad.'
    },
    {
      icon: Users,
      title: 'Soporte Especializado',
      description: 'Equipo de expertos disponible 24/7 para garantizar el funcionamiento óptimo de tus sistemas.'
    },
    {
      icon: Rocket,
      title: 'Escalabilidad Total',
      description: 'Arquitectura diseñada para crecer con tu negocio, adaptándose a nuevas necesidades y volúmenes.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Por qué elegir nuestros
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Servicios de IA?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Combinamos experiencia técnica con un enfoque centrado en resultados para impulsar tu transformación digital
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Metodología Probada
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Seguimos un proceso estructurado que garantiza resultados exitosos en cada proyecto de inteligencia artificial.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Análisis y Consultoría</h4>
                    <p className="text-gray-600 text-sm">Evaluamos tus necesidades y definimos la estrategia de IA más efectiva.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-purple-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Desarrollo Personalizado</h4>
                    <p className="text-gray-600 text-sm">Creamos soluciones adaptadas específicamente a tu sector y objetivos.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Implementación y Soporte</h4>
                    <p className="text-gray-600 text-sm">Desplegamos la solución y brindamos soporte continuo para optimización.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                <h4 className="text-xl font-bold mb-4">¿Listo para comenzar?</h4>
                <p className="mb-6 opacity-90">
                  Agenda una consulta gratuita y descubre cómo la IA puede transformar tu negocio.
                </p>
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Consulta Gratuita
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
