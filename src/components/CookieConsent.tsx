'use client';

import { useState } from 'react';
import { Cookie, ChevronDown, ChevronUp } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const secciones = [
  {
    id: 'consentimiento',
    titulo: 'Gestionar las preferencias de consentimiento',
    textoDerecha: 'Activas siempre',
    descripcion: (
      <>
        <p>
          Estas cookies son necesarias para que el sitio web funcione y no se pueden desactivar en nuestros sistemas.
          Usualmente están configuradas para responder a acciones hechas por usted para recibir servicios, tales como
          ajustar sus preferencias de privacidad, iniciar sesión en el sitio, o llenar formularios. Usted puede configurar
          su navegador para bloquear o alertar la presencia de estas cookies, pero algunas partes del sitio web no funcionarán.
          Estas cookies no guardan ninguna información personal identificable.
        </p>
        <p className="mt-1">
          <a
            href="https://policies.google.com/technologies/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            Información de las cookies
          </a>
        </p>
      </>
    ),
    tieneToggle: false,
  },
  {
    id: 'funcionalidad',
    titulo: 'Cookies de funcionalidad',
    descripcion: (
      <>
        <p>
          Estas cookies permiten que el sitio ofrezca una mejor funcionalidad y personalización. Pueden ser establecidas por nosotros
          o por terceras partes cuyos servicios hemos agregado a nuestras páginas. Si no permite estas cookies algunos de nuestros
          servicios no funcionarán correctamente.
        </p>
        <p className="mt-1">
          <a
            href="https://policies.google.com/technologies/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            Más información
          </a>
        </p>
      </>
    ),
    tieneToggle: true,
  },
  {
    id: 'dirigidas',
    titulo: 'Cookies dirigidas',
    descripcion: (
      <>
        <p>
          Estas cookies pueden estar en todo el sitio web, colocadas por nuestros socios publicitarios. Estos negocios pueden utilizarlas
          para crear un perfil de sus intereses y mostrarle anuncios relevantes en otros sitios. No almacenan información personal directamente,
          sino que se basan en la identificación única de su navegador y dispositivo de acceso al Internet. Si no permite estas cookies,
          tendrá menos publicidad dirigida.
        </p>
        <p className="mt-1">
          <a
            href="https://policies.google.com/technologies/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            Información de las cookies‎
          </a>
        </p>
      </>
    ),
    tieneToggle: true,
  },
  {
    id: 'rendimiento',
    titulo: 'Cookies de rendimiento',
    descripcion: (
      <>
        <p>
          Estas cookies nos permiten contar las visitas y fuentes de circulación para poder medir y mejorar el desempeño de nuestro sitio.
          Nos ayudan a saber qué páginas son las más o menos populares, y ver cuántas personas visitan el sitio. Toda la información que
          recogen estas cookies es agregada y, por lo tanto, anónima. Si no permite estas cookies no sabremos cuándo visitó nuestro sitio,
          y por lo tanto no podremos saber cuándo lo visitó.
        </p>
        <p className="mt-1">
          <a
            href="https://policies.google.com/technologies/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            Información de las cookies‎
          </a>
        </p>
      </>
    ),
    tieneToggle: true,
  },
];

const CookieConsent = () => {
  const [showModal, setShowModal] = useState(false);
  const [expandido, setExpandido] = useState<{ [key: string]: boolean }>({});
  const [toggles, setToggles] = useState<{ [key: string]: boolean }>({
    funcionalidad: false,
    dirigidas: false,
    rendimiento: false,
  });
  const [mostrarMas, setMostrarMas] = useState(false);

  const toggleExpandido = (id: string) => {
    setExpandido((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSwitch = (id: string) => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const aceptarTodas = () => {
    setToggles({
      funcionalidad: true,
      dirigidas: true,
      rendimiento: true,
    });
    setShowModal(false);
  };

  const rechazarTodas = () => {
    setToggles({
      funcionalidad: false,
      dirigidas: false,
      rendimiento: false,
    });
    setShowModal(false);
  };

  const confirmarPreferencias = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="fixed left-4 bottom-4 sm:left-6 sm:bottom-6 z-50">
        <Button
          onClick={() => setShowModal(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 hover:scale-110 transition-transform duration-300 text-white shadow-lg"
          style={{ boxShadow: '0 0 10px 1px rgba(56, 189, 248, 0.7)' }}
          aria-label="Abrir política de cookies"
        >
          <Cookie className="h-6 w-6" />
        </Button>
      </div>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent
          className="
            bg-background/95 backdrop-blur-md border border-white/40
            w-full max-w-[90vw] sm:max-w-4xl
            max-h-[80vh] overflow-y-auto overflow-x-hidden
            px-4 py-6 sm:px-8 sm:py-8 mx-auto rounded-lg
            ring-white ring-2 ring-offset-2 shadow-xl
          "
          style={{ boxShadow: '0 0 10px 3px rgba(255, 255, 255, 0.4)' }}
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Cookie className="h-5 w-5 text-cyan-400" />
              Política de Cookies
            </DialogTitle>
          </DialogHeader>

          <div className="pr-6 sm:pr-0">
            <p className="mt-4 text-sm text-foreground/70 leading-relaxed text-left md:text-justify">
              Cuando visita cualquier sitio web, el mismo podría obtener o guardar información en su navegador, generalmente mediante el uso de cookies.
              Esta información puede ser acerca de usted, sus preferencias o su dispositivo, y se usa principalmente para que el sitio funcione según lo esperado.
              Por lo general, la información no lo identifica directamente, pero puede proporcionarle una experiencia web más personalizada.
              Ya que respetamos su derecho a la privacidad, usted puede escoger no permitirnos usar ciertas cookies.
              Haga clic en los encabezados de cada categoría para saber más y cambiar nuestras configuraciones predeterminadas.
              Sin embargo, el bloqueo de algunos tipos de cookies puede afectar su experiencia en el sitio y los servicios que podemos ofrecer.{' '}
              <div></div>
              <a
                href="https://policies.google.com/technologies/cookies"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 font-semibold hover:underline"
              >
                Más información
              </a>
            </p>
          </div>

          <div className="flex gap-4 justify-center mt-4">
            <Button
              variant="outline"
              onClick={rechazarTodas}
              className="max-w-[140px]"
            >
              Rechazar todas
            </Button>
            <Button
              onClick={aceptarTodas}
              className="max-w-[140px] bg-gradient-to-r from-cyan-400 to-violet-500 text-white"
            >
              Permitir todas
            </Button>
          </div>

          <div className="flex justify-center mt-2">
            <button
              type="button"
              onClick={() => setMostrarMas((prev) => !prev)}
              className="text-cyan-400 font-semibold hover:underline"
              aria-expanded={mostrarMas}
            >
              {mostrarMas ? 'Mostrar menos' : 'Mostrar más'}
            </button>
          </div>

          {mostrarMas && (
            <div className="space-y-4 mt-6 ml-2 mr-6 sm:px-0 justify-center">
              {secciones.map(({ id, titulo, textoDerecha, descripcion, tieneToggle }) => (
                <div
                  key={id}
                  className="border border-white/40 rounded-md p-3 sm:p-4 cursor-pointer select-none"
                  style={{ boxShadow: '0 0 8px 1px rgba(255, 255, 255, 0.3)' }}
                >
                  <div
                    onClick={() => toggleExpandido(id)}
                    className="flex justify-between items-center"
                  >
                    <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm">
                      <button
                        aria-label={`Expandir sección ${titulo}`}
                        className="text-cyan-400 hover:text-cyan-600"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpandido(id);
                        }}
                      >
                        {expandido[id] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                      <span>{titulo}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      {textoDerecha && (
                        <span className="text-cyan-300 font-normal text-xs whitespace-nowrap">
                          {textoDerecha}
                        </span>
                      )}

                      {tieneToggle && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSwitch(id);
                          }}
                          className={`w-10 h-5 rounded-full p-[2px] transition-colors duration-300 ${
                            toggles[id]
                              ? 'bg-cyan-400'
                              : 'bg-gray-400 dark:bg-gray-600'
                          }`}
                          aria-pressed={toggles[id]}
                          aria-label={`Activar o desactivar ${titulo}`}
                        >
                          <div
                            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                              toggles[id] ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                  {expandido[id] && (
                    <div className="mt-3 text-xs text-foreground/70 leading-relaxed break-words">
                      {descripcion}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {mostrarMas && (
            <div className="flex gap-0 justify-evenly mt-8 mb-4 mx-4">
                
              <Button
                variant="outline"
                onClick={rechazarTodas}
                className="max-w-[240px]"
              >
                Rechazar todas
              </Button>
              <Button
                onClick={confirmarPreferencias}
                className="max-w-[240px] bg-gradient-to-r from-cyan-400 to-violet-500 text-white"
              >
                Confirmar mis preferencias
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsent;