
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'María González',
      role: 'CEO, TechCorp',
      content: 'La implementación del chatbot de IA redujo nuestros tiempos de respuesta en un 80% y mejoró significativamente la satisfacción del cliente.',
      rating: 5,
      avatar: 'MG'
    },
    {
      name: 'Carlos Rodríguez',
      role: 'Director de Operaciones, RetailPlus',
      content: 'El sistema de análisis predictivo nos ayudó a optimizar nuestro inventario y aumentar las ventas en un 35% en solo 3 meses.',
      rating: 5,
      avatar: 'CR'
    },
    {
      name: 'Ana Martínez',
      role: 'Gerente de Marketing, StartupXYZ',
      content: 'Los asistentes virtuales automatizaron nuestros procesos de marketing, liberando tiempo valioso para estrategias más creativas.',
      rating: 5,
      avatar: 'AM'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Clientes Satisfechos
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Historias reales de empresas que han transformado sus operaciones con nuestras soluciones de IA
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">40%</div>
              <div className="text-gray-700 font-medium mb-2">Reducción de Costos</div>
              <div className="text-sm text-gray-600">Promedio en automatización de procesos</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8">
              <div className="text-3xl font-bold text-purple-600 mb-2">3x</div>
              <div className="text-gray-700 font-medium mb-2">Aumento de Eficiencia</div>
              <div className="text-sm text-gray-600">En tareas automatizadas con IA</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-700 font-medium mb-2">Disponibilidad</div>
              <div className="text-sm text-gray-600">Sistemas funcionando sin interrupciones</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
