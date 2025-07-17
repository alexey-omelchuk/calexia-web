import { ThemeProvider } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';

const PoliticaCookies = () => {
  return (
    <ThemeProvider>
      <div className="bg-white text-gray-900">
        <div className="flex flex-col items-center py-8">
            <img src="/images/webp/iconCalexia.webp" title="Logotipo oficial de CalexIA agencia de inteligencia artificial" loading="lazy" alt="Logotipo oficial de CalexIA agencia de inteligencia artificial" className="w-16 h-16 mb-2" />
        <h1 className="text-2xl font-bold text-gray-800">CALEXIA</h1>
        </div>
        <main className="max-w-4xl mx-auto px-4 py-12 text-justify space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">Política de Cookies</h2>
            <p>
              En el sitio web de CALEXIA, accesible a través de <strong>calexia.es</strong>, recopilamos y utilizamos la información asociada a datos personales según se indica en la política de privacidad, y una de las formas en las que podríamos recopilar información es a través del uso de la tecnología llamada «cookies». En este sitio web utilizamos cookies para varias cosas.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">¿Qué es una cookie?</h3>
            <p>
              Las cookies son pequeños archivos de datos que se almacenan en el navegador de los usuarios cuando utilizan determinadas aplicaciones o acceden a páginas web. En entornos móviles, se utilizan tecnologías similares como identificadores del dispositivo, almacenamiento local o SDKs de terceros que permiten funciones equivalentes, como recordar preferencias o recopilar información estadística. Una cookie no es un virus, ni un troyano, ni un gusano, ni spam, ni spyware, ni abre ventanas pop-up.  </p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">¿Qué información almacena una cookie?</h3>
            <p>
              Las cookies no almacenan información sensible sobre los usuarios, como números de tarjetas de crédito o datos bancarios, fotografías o información personal, etc. Los datos que guardan las cookies son de carácter técnico y funcional, estadísticos, sobre preferencias personales, personalización de contenidos, etc.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">¿Qué cookies existen?</h3>
            <p>Según quién las gestione:</p>
            <ul className="list-disc ml-6">
              <li><strong>Cookies propias:</strong> son las que se envían al equipo de los usuarios desde un equipo o dominio gestionado por el titular del sitio o plataforma y desde el que se presta el servicio solicitado.</li>
              <li><strong>Cookies de terceros:</strong> las que se envían al equipo de los usuarios desde un equipo o dominio gestionado por una entidad diferente a la que es titular del sitio o plataforma, y que trata los datos obtenidos de las mismas.</li>
            </ul>

            <p className="mt-4">Según su caducidad y duración las cookies pueden ser:</p>
            <ul className="list-disc ml-6">
              <li><strong>Cookies de sesión:</strong> son las que viven únicamente mientras los usuarios están navegando y desaparecen al cerrar la pestaña o salir del sitio o plataforma.</li>
              <li><strong>Cookies persistentes:</strong> son las que se quedan en el navegador para recordar información de los usuarios en próximas visitas, de modo que los datos siguen almacenados en el equipo y pueden ser accedidos y tratados durante un periodo definido por el responsable de las cookies, que puede ir de minutos a varios años.</li>
            </ul>

            <p className="mt-4">Según su finalidad y funcionalidad hay varios tipos de cookies:</p><div></div>
            <ul className="list-disc ml-6">
              <li><strong>Cookies Técnicas:</strong> son las cookies más elementales y permiten, entre otras cosas, saber cuándo está navegando un humano o una aplicación automatizada, cuando navegan usuarios anónimos o usuarios registrados, que son tareas básicas para el funcionamiento de cualquier aplicación dinámica o sitio web. Estas cookies recogen información de configuración para el correcto funcionamiento de la aplicación o sitio web.</li>
              <li><strong>Cookies Personalización:</strong> son cookies útiles para mejorar la experiencia de los usuarios una vez acceden a la plataforma o sitio y para modificar o recordar configuraciones. Estas cookies permiten a los usuarios acceder al servicio con algunas características generales predefinidas como por ejemplo el idioma, tipo de navegador a través del cual se accede al servicio, la configuración regional desde donde se accede, etc.</li>
              <li><strong>Cookies Análisis:</strong> son cookies que recogen información sobre el tipo de navegación que están realizando los usuarios, las secciones que más utilizan, franja horaria de uso, idioma, etc. Son cookies que se encargar de trazar el comportamiento de los usuarios con el fin de realizar un estudio estadístico. Permiten al responsable de estas el seguimiento y análisis del comportamiento de los usuarios.</li>
              <li><strong>Cookies Publicitarias:</strong> son las cookies que muestran publicidad en función de la navegación de los usuarios, su país de procedencia, idioma, etc. Son cookies que utilizan el comportamiento de los usuarios para establecer patrones de consumo y crear audiencias publicitarias de gustos similares. Permiten la gestión de los espacios publicitarios incluidos en plataformas, aplicaciones o sitios web de la forma más eficaz posible.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">COOKIES ACEPTADAS POR LA NORMATIVA Y COOKIES EXCEPTUADAS</h3>
            <p>
              Según la directiva de la Unión Europea, las cookies que requieren el consentimiento informado por parte de los usuarios son las cookies de analítica y las de publicidad y afiliación, quedando exceptuadas las de carácter técnico y las necesarias para el funcionamiento de una aplicación, plataforma o sitio web o la prestación de servicios expresamente solicitados por los usuarios.</p>
          </section>

    <section>
  <h3 className="text-xl font-bold mb-2">¿Qué cookies utiliza este sitio web?</h3>
  <p>
    Este sitio web utiliza cookies propias y de terceros. A continuación se detallan las categorías de cookies utilizadas:
  </p>

  <h4 className="text-lg font-semibold mt-4">Cookies propias y necesarias</h4>
  <ul className="list-disc ml-6 space-y-2 mt-2">
    <li>
      <strong>Inicio de sesión:</strong> permiten autenticarte y gestionar tu sesión en el sitio web.
    </li>
    <li>
      <strong>Personalización:</strong> nos ayudan a recordar con qué personas o sitios has interactuado, para mostrarte contenido relevante.
    </li>
    <li>
      <strong>Preferencias:</strong> nos permiten recordar tus ajustes como idioma o configuración de privacidad.
    </li>
    <li>
      <strong>Seguridad:</strong> se usan para prevenir riesgos de seguridad, como detectar intentos de acceso no autorizados.
    </li>
  </ul>

  <p className="mt-4">
    Estas cookies son esenciales para el correcto funcionamiento del sitio web. Sin ellas, algunas funciones básicas como el acceso a áreas seguras o la navegación podrían no estar disponibles.
  </p>

  <h4 className="text-lg font-semibold mt-6">Cookies de terceros</h4>
  <p className="mt-2">
    Algunas funcionalidades del sitio pueden hacer uso de servicios proporcionados por terceros (como OpenAI, LinkedIn, Google, entre otros), los cuales pueden instalar sus propias cookies o tecnologías similares.
  </p>

  <p className="mt-2">Ejemplos comunes de cookies de terceros:</p>
  <ul className="list-disc ml-6 space-y-2 mt-2">
    <li>SDK de LinkedIn (integración de login o tracking).</li>
    <li>Google Tag Manager.</li>
    <li>SDK de Facebook (para fines de marketing).</li>
    <li>Stripe (para gestión de pagos).</li>
  </ul>

  <h4 className="text-lg font-semibold mt-6">Políticas de cookies de servicios de terceros</h4>
  <p className="mt-2">
    Puedes consultar más información sobre las políticas de cookies de los servicios que podrían utilizarse en este sitio web en los siguientes enlaces:
  </p>
  <ul className="list-disc ml-6 space-y-2 mt-2">
    <li>
      Cookies de Facebook:&nbsp;
      <a href="https://www.facebook.com/policies/cookies/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
        https://www.facebook.com/policies/cookies/
      </a>
    </li>
    <li>
      Cookies de LinkedIn:&nbsp;
      <a href="https://es.linkedin.com/legal/cookie-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
        https://es.linkedin.com/legal/cookie-policy
      </a>
    </li>
    <li>
      Cookies de Instagram:&nbsp;
      <a href="https://help.instagram.com/1896641480634370?ref=ig" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
        https://help.instagram.com/1896641480634370?ref=ig
      </a>
    </li>
    <li>
      Cookies de YouTube:&nbsp;
      <a href="https://www.youtube.com/static?template=terms&hl=es&gl=ES" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
        https://www.youtube.com/static?template=terms&hl=es&gl=ES
      </a>
    </li>
    <li>
      Cookies de OpenAI:&nbsp;
      <a href="https://openai.com/es-ES/policies/cookie-policy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
        https://openai.com/es-ES/policies/cookie-policy/
      </a>
    </li>
  </ul>
</section>


          <section>
            <h3 className="text-xl font-semibold mb-2">Listado de cookies utilizadas</h3>
            <p>
              *Bajo este epígrafe titulado LISTADO DE COOKIES UTILIZADAS se debe recoger la descripción técnica detallada de las cookies concretas utilizadas y la referencia a su duración y a si son o no necesarias.
            </p>
          </section>

          <section>
  <h3 className="text-xl font-semibold mb-2">¿Se pueden eliminar las cookies?</h3>
  <p>
    Las cookies se pueden eliminar y también bloquear, ya sea de forma general o específica para un dominio concreto.
  </p>
  <p className="mt-2">
    Para eliminarlas en una plataforma, aplicación o sitio web, los usuarios deben acceder a la configuración de su navegador. Allí podrán localizar las cookies asociadas al dominio en cuestión y proceder a su eliminación. No obstante, deben tener en cuenta que la eliminación de las cookies técnicas necesarias podría impedir o dificultar la navegación o el correcto funcionamiento del sitio.
  </p>

  <p className="mt-4">A continuación, se incluyen enlaces a la configuración de cookies de los navegadores más comunes:</p>
  <ul className="list-disc ml-6 space-y-2 mt-2">
    <li>
      Configuración de cookies para Google Chrome:&nbsp;
      <a
        href="https://support.google.com/chrome/answer/95647?hl=es"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <p>https://support.google.com/chrome/answer/95647?hl=es</p>
      </a>
    </li>
    <li>
      Configuración de cookies para Apple Safari:&nbsp;
      <a
        href="https://support.apple.com/es-es/HT201265"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <p>https://support.apple.com/es-es/HT201265</p>
      </a>
    </li>
    <li>
      Configuración de cookies para Internet Explorer:
      <a
        href="https://support.microsoft.com/en-us/help/17442/windows-internet-explorer-delete-manage-cookies#ie=ie-10"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <p>https://support.microsoft.com/en-us/help/17442/windows-internet-explorer-delete-manage-cookies#ie=ie-10</p>
      </a>
    </li>
    <li>
      Configuración de cookies para Mozilla Firefox:&nbsp;
      <a
        href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <p>https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias</p>
      </a>
    </li>
  </ul>
</section>


          <section>
            <h3 className="text-xl font-bold mb-2">Aceptación de cookies</h3>
            <p>
                Si los usuarios marcan la casilla de aceptación dispuesta en el pop-up o aviso de configuración de cookies después de haberse informado sobre nuestra Política de Cookies entendemos que aceptan la utilización de las cookies desplegadas que han sido expresamente seleccionadas.</p>
<p>Al acceder a este sitio web por primera vez, los usuarios verán una advertencia donde se le informa de la utilización de las cookies y donde puede consultar y configurar esta política de cookies. Si los usuarios consienten la utilización de cookies marcando la casilla de aceptación se entenderá que han consentido la política de cookies y, por tanto, la instalación de las cookies propias necesarias en su equipo o dispositivo, y si en la configuración seleccionan cookies de instalación opcional concretas, estas se instalarán también al marcar la casilla de aceptación.
</p><p>Además del uso de nuestras cookies propias, permitimos a terceros establecer cookies y acceder a ellas en el dispositivo de los usuarios. El consentimiento del uso de las cookies de terceros está ligado a la aceptación expresa de los usuarios después de configurar las cookies y de marcar las casillas correspondientes por voluntad propia.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">Más información sobre las cookies</h3>
                          <p>Para más información los usuarios pueden consultar el reglamento sobre cookies publicado por la Agencia Española de Protección de Datos en su «Guía sobre el uso de las cookies» y obtener más información adicional sobre las cookies en Internet en http://www.aboutcookies.org/</p>
<p>Si los usuarios desean tener un mayor control sobre la configuración e instalación de cookies puede recurirr a la instalación de programas o complementos a su navegador, conocidos como herramientas de «Do Not Track», que le permitirán escoger aquellas cookies que desee permitir.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">Cambios en la Política de Cookies</h3>
            <p>
              CALEXIA se reserva el derecho a modificar la presente política de cookies para adaptarla a las novedades legislativas o jurisprudenciales que se pudieran producir, así como a las prácticas del sector. En estos casos se anunciarán en el sitio web los cambios con la debida antelación, o bien se comunicarán a los usuarios registrados antes de su puesta en práctica.
            </p>

            <p><strong>Política actualizada el 3 de julio de 2025.</strong></p>
          </section>
        </main>
        <CookieConsent />
      </div>
    </ThemeProvider>
  );
};

export default PoliticaCookies;
