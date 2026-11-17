import { Link } from "@tanstack/react-router";

import logoSimbolo from "@/assets/logos/logo-simbolo.webp.asset.json";
import { INSTAGRAM_URL } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-guion bg-piedra text-tinta">
      <div className="contenedor flex flex-col items-center gap-6 py-12 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-5">
          <img src={logoSimbolo.url} alt="Guion Propio" className="h-16 w-auto" loading="lazy" />
          <p className="font-display text-xl text-tinta">Eventos escritos a tu manera</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="enlace inline-flex min-h-11 items-center">
                Instagram
              </a>
            </li>
            <li>
              <Link to="/blog" className="enlace inline-flex min-h-11 items-center">Blog</Link>
            </li>
            <li>
              <Link to="/aviso-legal" className="enlace inline-flex min-h-11 items-center">Aviso legal</Link>
            </li>
            <li>
              <Link to="/privacidad" className="enlace inline-flex min-h-11 items-center">Privacidad</Link>
            </li>
            <li>
              <Link to="/privacidad" hash="cookies" className="enlace inline-flex min-h-11 items-center">Cookies</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
