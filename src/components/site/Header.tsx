import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import logoCompleto from "@/assets/logos/logo-completo.webp.asset.json";
import { FOTOS_NAV_LABEL } from "@/lib/config";

const enlaces = [
  { to: "/", label: "Inicio" },
  { to: "/fotos", label: FOTOS_NAV_LABEL },
  { to: "/blog", label: "Blog" },
] as const;

export function Header() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-piedra bg-crema/95 backdrop-blur">
      <div className="contenedor flex items-center justify-between gap-3 py-3">
        <Link to="/" className="shrink-0 p-1" onClick={() => setAbierto(false)}>
          <img src={logoCompleto.url} alt="Guion Propio" className="h-14 w-auto md:h-16" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {enlaces.map((e) => (
            <Link
              key={e.to}
              to={e.to}
              className="inline-flex min-h-11 items-center font-medium text-tinta hover:text-guion"
              activeProps={{ className: "text-guion underline decoration-mostaza decoration-2 underline-offset-8" }}
              activeOptions={e.to === "/blog" ? { exact: false } : { exact: true }}
            >
              {e.label}
            </Link>
          ))}
          <Link to="/contacto" className="btn btn-principal">
            Cuéntame tu idea
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link to="/contacto" className="btn btn-principal px-4 text-[0.95rem]" onClick={() => setAbierto(false)}>
            Cuéntame tu idea
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-guion"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="border-t border-piedra bg-crema md:hidden">
          <ul className="contenedor flex flex-col py-2">
            {enlaces.map((e) => (
              <li key={e.to}>
                <Link
                  to={e.to}
                  className="flex min-h-12 items-center text-lg font-medium text-tinta"
                  activeProps={{ className: "text-guion" }}
                  activeOptions={e.to === "/blog" ? { exact: false } : { exact: true }}
                  onClick={() => setAbierto(false)}
                >
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
