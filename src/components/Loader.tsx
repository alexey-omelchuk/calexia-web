import { useEffect, useState } from 'react';

const Loader = () => {
  const [shouldRender, setShouldRender] = useState(false); // controla si mostrar el loader
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const showDelay = 500; // si tarda más de esto, mostrar loader
    const hideDelay = 5000; // a los 5s lo ocultamos forzosamente

    const showTimer = setTimeout(() => setShouldRender(true), showDelay);
    const forceHideTimer = setTimeout(() => {
      setIsVisible(false);
    }, hideDelay);

    const handleLoad = () => {
      clearTimeout(showTimer);
      clearTimeout(forceHideTimer);
      setIsVisible(false);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      clearTimeout(showTimer);
      clearTimeout(forceHideTimer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  if (!shouldRender || !isVisible) return null;

  return (
    <div className="loader-overlay fixed inset-0 z-[9999] bg-white flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="loader-spinner mb-4 w-12 h-12 border-4 border-t-cyan-400 border-b-violet-500 rounded-full animate-spin"></div>
        {/* Puedes volver a mostrar logo o texto si quieres */}
      </div>
    </div>
  );
};

export default Loader;
