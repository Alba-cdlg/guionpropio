import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const CLAVE = "guionpropio_aviso_cookies";

export function AvisoCookies() {
  const [visible, setVisible] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CLAVE)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (visible) boton.current?.focus({ preventScroll: true });
  }, [visible]);

  if (!visible) return null;

  const aceptar = () => {
    try {
      localStorage.setItem(CLAVE, "visto");
    } catch {
      /* sin almacenamiento: solo se cierra */
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-labelledby="aviso-cookies-titulo"
      className="fixed inset-x-3 bottom-3 z-50 max-w-md rounded-xl border border-guion/20 bg-crema p-5 text-tinta shadow-lg md:left-6 md:bottom-6 md:right-auto"
    >
      <h2 id="aviso-cookies-titulo" className="text-xl">Cookies, sin letra pequeña</h2>
      <p className="mt-2 text-base">
        Aquí no hay cookies de publicidad ni de analítica. Solo guardo en tu navegador lo necesario para que la web
        funcione y para que puedas volver a tu calculadora durante 7 días. Tienes todos los detalles en la{" "}
        <Link to="/privacidad" hash="cookies" className="enlace">política de privacidad</Link>.
      </p>
      <button ref={boton} type="button" onClick={aceptar} className="btn btn-secundario mt-4 w-full">
        Entendido
      </button>
    </div>
  );
}
