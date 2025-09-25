import { Mail, MapPin, Linkedin, Instagram, Youtube } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';
import LineaSeparadora from './LineaSeparadora';

const Footer = () => {
  return (
    <>
      <div className="gradient-divider"></div>

      <footer className="bg-slate-900 text-white border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Columna izquierda */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0a0f2c] to-[#1c0f3a] rounded-lg flex items-end justify-center mr-0">
                  <img src="/images/webp/iconCalexia.webp" loading="lazy" title="Logotipo oficial de CalexIA agencia de inteligencia artificial" alt="Logotipo oficial de CalexIA agencia de inteligencia artificial" className="w-8 h-8 mb-1" />
                </div>
                <span className="ml-3 text-xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                  CALEXIA
                </span>
              </div>
              <div className="space-y-3 mb-6 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                  <MapPin className="h-4 w-4 mr-3 flex-shrink-0" />
                  <span>Valencia, España</span>
                </div>
                <div className="flex items-center justify-center md:justify-start text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                  <Mail className="h-4 w-4 mr-3 flex-shrink-0" />
                  <span>info@calexia.es</span>
                </div>
              </div>
            </div>

            {/* Columna central - Iconos sociales */}
            <div className="flex justify-center">
              <div className="flex space-x-4">
                <a
                //   href="https://www.linkedin.com/company/calexiacorp"
                  href="https://www.linkedin.com/in/alexey-omelchuk/"

                  target="_blank"
                  className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                    href="https://www.instagram.com/calexia.agency/"
                //   href="https://www.instagram.com/calexiacorp/"
                  target="_blank"
                  className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://www.tiktok.com/@calexia.agency"
                  target="_blank"
                  className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110"
                >
                  <FaTiktok className="h-5 w-5" />
                </a>
                
                {/* Youtube */}
                {/* <a
                  href="https://www.youtube.com/@calex_IA"
                  target="_blank"
                  className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110"
                >
                  <Youtube className="h-5 w-5" />
                </a> */}
              </div>
            </div>

            {/* Columna derecha */}
            <div className="text-center md:text-right">
              <h3 className="font-semibold text-lg mb-4 text-white">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/dpa"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                  >
                    Acuerdo de procesamiento de datos
                  </a>
                </li>
                <li>
                  <a
                    href="/aviso-legal"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                  >
                    Aviso legal
                  </a>
                </li>
                <li>
                  <a
                    href="/politica-de-cookies"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                  >
                    Política de cookies
                  </a>
                </li>
                <li>
                  <a
                    href="/politica-de-privacidad"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                  >
                    Política de privacidad
                  </a>
                </li>
                <li>
                  <a
                    href="/terminos-y-condiciones"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                  >
                    Términos y condiciones
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-12 pt-8">
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                © 2025 CalexIA. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
