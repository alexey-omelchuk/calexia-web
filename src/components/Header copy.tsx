import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ThemeToggle';

const Header = () => {

  const [isOpen, setIsOpen] = useState(false);

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navigation = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Soluciones', href: '#services' },
    { name: 'Nuestro Proceso', href: '#how-we-work' },
    { name: 'Qué Nos Hace Diferentes', href: '#why-trust-us' },
    { name: 'Sobre Nosotros', href: '#behind' },
    { name: 'Contacto', href: '#contact', highlight: true },
    { name: '¿Dudas?', href: '#doubts' },
  ];

  return (
    <header className="fixed w-full bg-background/80 backdrop-blur-md z-50 border-b border-border/50">
      <nav className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-16 ">
        <div className="flex justify-between items-center py-4 ">
          <div className="flex items-center flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0a0f2c] to-[#1c0f3a] rounded-lg flex items-end justify-center mr-0">
                <img src="/images/webp/iconCalexia.webp" title="Logotipo oficial de CalexIA agencia de inteligencia artificial" loading="lazy" alt="Logotipo oficial de CalexIA agencia de inteligencia artificial" className="w-8 h-8 mb-1" />
            </div>

            <span className="ml-3 text-xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              CALEXIA
            </span>
          </div>

          {/* Desktop Navigation */}
          {/* <div className="hidden md:flex items-center gap-x-6"> */}
          {/* <div className="hidden md:flex items-center gap-x-10"> */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-x-10">


            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`transition-colors duration-300 font-medium relative group ${
                  item.highlight 
                    ? 'text-cyan-400 hover:text-cyan-300' 
                    : 'text-foreground/70 hover:text-cyan-400'
                }`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            // item.onClick ? (
            //         <button
            //         key={item.name}
            //         onClick={item.onClick}
            //         className={`transition-colors duration-300 font-medium relative group ${
            //             item.highlight 
            //             ? 'text-cyan-400 hover:text-cyan-300' 
            //             : 'text-foreground/70 hover:text-cyan-400'
            //         }`}
            //         >
            //         {item.name}
            //         <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 group-hover:w-full"></span>
            //         </button>
            //     ) : (
            //         <a
            //         key={item.name}
            //         href={item.href}
            //         className={`transition-colors duration-300 font-medium relative group ${
            //             item.highlight 
            //             ? 'text-cyan-400 hover:text-cyan-300' 
            //             : 'text-foreground/70 hover:text-cyan-400'
            //         }`}
            //         >
            //         {item.name}
            //         <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 group-hover:w-full"></span>
            //         </a>
            //     )
            ))}
             <div className="ml-20">
                <ThemeToggle />
            </div>
            <a href="https://cal.com/calexia/30min"
                target="_blank"
                rel="noopener noreferrer"
                 className="ml-2"
                >
                <Button className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white border-0 hover:scale-105 transition-all duration-300">
                    Agendar Ya
                </Button>
                </a>

          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
                        <a
                href="https://cal.com/calexia/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="mr-2"
            >
                <Button className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white border-0 hover:scale-105 transition-all duration-300 text-sm px-4 py-2">
                Agendar Ya
                </Button>
            </a>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-cyan-400 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`transition-colors duration-300 font-medium ${item.highlight 
                      ? 'text-cyan-400 hover:text-cyan-300' 
                      : 'text-foreground/70 hover:text-cyan-400'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white border-0 hover:scale-105 transition-all duration-300"
              >
                Agendar Ya
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
