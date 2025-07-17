import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Resend } from 'resend';

dotenv.config();

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(cors());
app.use(express.json());

// Estructura en memoria para control de spam
const ipRequestLog: { [ip: string]: number[] } = {};

const sanitize = (str: string) =>
  str
    .replace(/<[^>]*>?/gm, '')
    .replace(/script/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '');

app.post('/api/contact', async (req, res) => {
  const ip =
    req.headers['x-forwarded-for']?.toString().split(',')[0] ||
    req.socket.remoteAddress ||
    'unknown';

  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutos
  const maxRequests = 10;

  ipRequestLog[ip] = (ipRequestLog[ip] || []).filter(ts => now - ts < windowMs);
  ipRequestLog[ip].push(now);

  if (ipRequestLog[ip].length > maxRequests) {
    return res.status(429).json({ message: 'Demasiados mensajes. Intenta más tarde.' });
  }

  const { name, email, company, message } = req.body;

  const content = `
    Nombre: ${sanitize(name)}
    Email: ${sanitize(email)}
    Empresa: ${sanitize(company)}
    Mensaje:\n${sanitize(message)}
  `;

  try {
    await resend.emails.send({
      from: 'Formulario Calexia <onboarding@resend.dev>',
      to: ['calexiacorp@gmail.com'],
      subject: `Nuevo mensaje desde el formulario de contacto de ${sanitize(company)}`,
      text: content,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Error al enviar correo:', err);
    return res.status(500).json({ message: 'Error al enviar el mensaje' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor backend corriendo en puerto ${PORT}`));
