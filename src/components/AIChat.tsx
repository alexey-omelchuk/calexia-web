'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BotMessageSquare, Send, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const getOrCreateSessionId = (): string => {
  // Intentar obtener del sessionStorage primero
  let sessionId = sessionStorage.getItem('chatSessionId');
  
  if (!sessionId) {
    // Si no existe, crear uno nuevo único
    sessionId = `chat_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem('chatSessionId', sessionId);
  }
  
  return sessionId;
};

const AIChat = ({ isOpen, onClose }: AIChatProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '¡Hola! 👋 Soy el asistente de **CalexIA**. Estoy aquí para mostrarte cómo la **inteligencia artificial** puede **ahorrarte tiempo, dinero y trabajo.** ¿Quieres que te muestre cómo podrías aplicar IA en tu negocio o prefieres agendar una reunión directa?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL ?? '';
//   const N8N_WEBHOOK_URL = import.meta.env.N8N_WEBHOOK_URL ?? '';
    const [sessionId] = useState(() => getOrCreateSessionId());


  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      inputRef.current?.focus();
    } else {
      const timeout = setTimeout(() => {
        setIsVisible(false);
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

    useEffect(() => {
    if (messages.length === 0) return;

    const lastMessage = messages[messages.length - 1];

    if (lastMessage.isUser) {
        // Si el último mensaje es del usuario, hacemos scroll
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
    // Si es mensaje del bot, NO hacemos scroll automático para no bajar.
    }, [messages]);

  // Cerrar automáticamente el chat en móvil si se hace clic en un enlace interno (#services)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.innerWidth <= 768) {
        onClose();
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [onClose]);

  const sendMessage = async () => {
    if (!inputValue.trim() || !N8N_WEBHOOK_URL) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    const payload = {
      body: [
        {
          sessionId: sessionId,
          action: 'sendMessage',
          chatInput: inputValue,
        },
      ],
    };

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      let botText = '';

      if (Array.isArray(data) && data[0]?.output) botText = data[0].output;
      else if (data?.output) botText = data.output;
      else if (typeof data === 'string') botText = data;
      else botText = 'Lo siento, no tengo respuesta.';

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: botText,
          isUser: false,
          timestamp: new Date(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: 'Disculpa, hubo un error técnico. Intenta de nuevo más tarde.',
          isUser: false,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className={`fixed bottom-6 z-50 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 transition-all duration-700 ease-in-out transform ${
        isOpen
          ? 'opacity-100 scale-100 translate-y-0'
          : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
      }`}
    >
      {isVisible && (
        <div
          className="relative w-96 h-[500px] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900"
          style={{
            boxShadow:
              '0 0 30px 4px rgba(173, 216, 230, 0.3), 0 0 15px 2px rgba(0, 255, 255, 0.2)',
            transition: 'box-shadow 0.6s ease-in-out',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-violet-900/20 to-slate-900/80 animate-pulse z-0" />
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute w-1 h-1 bg-white/10 rounded-full animate-ping top-[10%] left-[20%]" />
            <div className="absolute w-1.5 h-1.5 bg-cyan-400/20 rounded-full animate-pulse top-[50%] left-[70%]" />
            <div className="absolute w-1 h-1 bg-violet-400/20 rounded-full animate-ping top-[80%] left-[30%]" />
            <div className="absolute w-0.5 h-0.5 bg-white/10 rounded-full animate-ping top-[30%] left-[90%]" />
          </div>

          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b border-slate-700 bg-gradient-to-r from-slate-800 to-slate-700 rounded-t-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 flex items-center justify-center animate-pulse">
                  <BotMessageSquare className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold block bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow">
              {/* Inteligencia Artificial */}
              Asistente IA de CALEXIA
            </h3>
                  <h3 className="text-white font-semibold"></h3>
                  <p className="text-xs font-bold text-gray-400">En línea</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-white h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80 custom-scrollbar">
              {messages.map((msg, index) => {
                const isLast = index === messages.length - 1;
                return (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} ${
                      isLast
                        ? msg.isUser
                          ? 'animate-fadeInUp'
                          : 'animate-fadeInLeft'
                        : ''
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-2xl transition-all duration-300 ${
                        msg.isUser
                          ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-white'
                          : 'bg-slate-800 text-gray-100 border border-slate-700'
                      }`}
                    >
                      <ReactMarkdown
                        components={{
                          a: ({ href, children }) => {
                            const isExternal =
                              href?.startsWith('http') && !href.includes('calexia.es');

                            return (
                              <b><a
                                href={href}
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                className="text-blue-400 underline hover:text-blue-300 transition-colors"
                              >
                                {children}
                              </a></b>
                            );
                          },
                        }}
                      >
                        {msg.text}
                      </ReactMarkdown>

                      <p className="text-xs mt-1 text-right text-white opacity-75">
                        {msg.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center justify-center h-14 mt-4 bg-slate-800 border border-slate-700 rounded-2xl px-4 py-2">
                    <div className="flex space-x-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-slate-700">
              <div className="flex space-x-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                //   onKeyPress={handleKeyPress}
                  onKeyDown={handleKeyPress}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 bg-slate-800 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl h-full"
                  disabled={isTyping}
                />
                <Button
                  onClick={sendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="h-9.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-md hover:shadow-cyan-400/40 focus:outline-none focus:ring-2 focus:ring-cyan-300 disabled:opacity-50 transition-all flex items-center justify-center"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChat;
