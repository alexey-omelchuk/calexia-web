import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

const MAX_EMAILS = 10;
const TIME_FRAME_MS = 10 * 60 * 1000;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [sendTimestamps, setSendTimestamps] = useState<number[]>(() => {
    const saved = localStorage.getItem('emailSendTimestamps');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('emailSendTimestamps', JSON.stringify(sendTimestamps));
  }, [sendTimestamps]);

  const sanitizeInput = (input: string) => input
    .replace(/<[^>]*>?/gm, '')
    .replace(/script/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '');

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeInput(value);
    setFormData(prev => ({ ...prev, [name]: sanitizedValue }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const canSendEmail = () => {
    const now = Date.now();
    const windowStart = now - TIME_FRAME_MS;
    const recentTimestamps = sendTimestamps.filter(t => t > windowStart);
    return recentTimestamps.length < MAX_EMAILS;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: formData.name.trim() === '' ? 'El nombre es obligatorio' : '',
      email:
        formData.email.trim() === ''
          ? 'El email es obligatorio'
          : !validateEmail(formData.email)
          ? 'El email no es válido'
          : '',
      company: formData.company.trim() === '' ? 'El nombre de la empresa es obligatorio' : '',
      message: formData.message.trim() === '' ? 'El mensaje es obligatorio' : ''
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(error => error !== '')) return;

    if (!canSendEmail()) {
      toast.warning('Límite alcanzado', {
        description: `Has enviado más de ${MAX_EMAILS} mensajes en los últimos ${TIME_FRAME_MS / 60000} minutos.`,
        className:
          'bg-amber-500/90 dark:bg-amber-400/80 text-white border border-amber-700/30 shadow-lg rounded-xl px-4 py-3 text-sm',
        icon: '⚠️'
      });
      return;
    }

    try {
      // Envío por emailjs (actual, comentado)
      /*
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY!
      );
      */

      // Envío al servidor para que active workflow n8n
    const N8N_WEBHOOK_FORM_URL = import.meta.env.VITE_N8N_WEBHOOK_FORM_URL ?? '';

      fetch(N8N_WEBHOOK_FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).then(async res => {
        if (!res.ok) {
          const err = await res.json();
          console.error('Error backend form:', err);
        }
      }).catch(err => {
        console.error('Error enviando al backend:', err);
      });

      toast.success('¡Mensaje enviado!', {
        description: 'Gracias por tu mensaje. Te responderemos pronto.',
        className:
          'bg-emerald-600/90 dark:bg-emerald-500/80 text-white border border-emerald-700/40 shadow-lg rounded-xl px-4 py-3 text-sm',
        icon: '✅'
      });

      setFormData({ name: '', email: '', company: '', message: '' });

      const now = Date.now();
      const windowStart = now - TIME_FRAME_MS;
      const filtered = sendTimestamps.filter(t => t > windowStart);
      setSendTimestamps([...filtered, now]);
    } catch (error) {
      console.error('Error al enviar:', error);
      toast.error('Error al enviar', {
        description: 'Hubo un problema. Intenta de nuevo más tarde.',
        className:
          'bg-red-600/90 dark:bg-red-500/80 text-white border border-red-700/40 shadow-lg rounded-xl px-4 py-3 text-sm',
        icon: '❌'
      });
    }
  };

  return (
    <div id="form" className="max-w-3x1 mx-auto py-10">
      <div id="doubts">&nbsp;</div>
      <div>&nbsp;</div>
      <div>&nbsp;</div>
      <div>&nbsp;</div>
      <h2
        className="text-4xl md:text-4xl font-bold text-foreground mb-8"
        style={{ lineHeight: '1.3' }}
      >
        ¿Tienes una duda rápida?{' '}
        <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
          💬 Chatea con nuestro asistente <div>abajo a la derecha</div>{' '}
        </span>
        <span className="block mt-2 text-foreground/80">
          O rellena el formulario <div>y te respondemos por correo:</div>{' '}
        </span>
      </h2>
      <Card className="border-2 border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all placeholder:text-muted-foreground text-foreground"
                  placeholder="Tu nombre"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all placeholder:text-muted-foreground text-foreground"
                  placeholder="tu@email.com"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>
            </div>
            <div>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all placeholder:text-muted-foreground text-foreground"
                placeholder="Nombre de tu empresa"
              />
              {errors.company && <p className="text-red-400 text-sm mt-1">{errors.company}</p>}
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all resize-none placeholder:text-muted-foreground text-foreground"
                placeholder="Cuéntanos sobre tu proyecto..."
              />
              {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white py-3 text-lg hover:scale-105 transition-all duration-300"
            >
              Enviar Mensaje
              <Send className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactForm;
