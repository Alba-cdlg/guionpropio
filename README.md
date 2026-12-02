# Guion Propio

Web de eventos temáticos en Asturias, con un generador de presupuesto orientativo y un asistente de IA que resuelve dudas sin prometer lo que no puede cumplir.

**Web publicada:** https://guionpropio.lovable.app

Proyecto final del curso oficial del SEPE **Inteligencia Artificial Aplicada a la Empresa** (especialidad IFCT0019, 280 h), impartido en Ingeus en 2026.

---

## Qué hace

- **Generador de presupuesto orientativo** (`/presupuesto`): la persona cuenta su idea (tipo de celebración, personas, temática, zona, servicios…) y recibe un precio aproximado o, si el caso lo necesita, una valoración personalizada.
- **Estimación en PDF**: el resultado se puede descargar en PDF con el desglose y los avisos.
- **Reserva de videollamada**: enlace directo a la herramienta de reservas desde el resultado y desde el PDF.
- **Emails automáticos**: el resultado del presupuesto se envía a un grupo de MailerLite, que activa una secuencia de emails.
- **Asistente de IA (Tidio)**: responde dudas frecuentes con el tono de la marca, avisa de que es una IA, no da precios cerrados, fechas ni descuentos y, cuando no sabe algo, deriva al email.
- **Contenido**: inicio, galería de fotos, blog con artículos sobre eventos temáticos y formulario de contacto.
- **Básicos de una web real**: aviso de cookies, páginas legales y sitemap.

## Cómo lo hice

La web está construida con **Lovable**, una herramienta de desarrollo con IA, a partir de mis indicaciones. Mi parte fue definir el contenido, la identidad verbal y visual de la marca, y las tarifas y reglas del presupuesto; revisar y probar cada cambio; y configurar el asistente de Tidio y la automatización de MailerLite.

El asistente de Tidio lo configuré yo: empecé con preguntas frecuentes y el tono de la marca, y lo fui ajustando a base de pruebas (incluidas preguntas difíciles o absurdas) hasta dejarle límites claros.

## Tecnologías

- React + TypeScript, TanStack Start y TanStack Router, Vite
- Tailwind CSS y componentes Radix UI (shadcn/ui)
- Formularios con React Hook Form y validación con Zod
- Generación de PDF con pdf-lib
- Supabase (base de datos)
- API de MailerLite (función de servidor)
- Tidio (asistente de IA)
- Pruebas automáticas con Vitest (cálculo del presupuesto, navegación, galería y rutas)

## Ejecutar en local

Necesitas Node.js y npm.

```sh
git clone https://github.com/Alba-cdlg/guionpropio.git
cd guionpropio
npm i
npm run dev
```

Pruebas:

```sh
npm test
```

Para el envío a MailerLite hace falta la variable de entorno `MAILERLITE_API_KEY` en el servidor. Las claves privadas no están en el repositorio.

## Autora

**Alba Cañedo de la Grana** · Desarrolladora web full stack junior e IA aplicada
[LinkedIn](https://www.linkedin.com/in/albacanedodelagrana) · [Portfolio](https://alba-cdlg.github.io)
