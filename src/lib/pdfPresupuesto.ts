/*
 * PDF de la estimación (solo navegador). Mismo contenido que la pantalla de resultado.
 * Importar dinámicamente: usa canvas y fetch.
 */
import { PDFArray, PDFDocument, PDFName, PDFString, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import frauncesUrl from "@fontsource/fraunces/files/fraunces-latin-600-normal.woff?url";
import figtreeUrl from "@fontsource/figtree/files/figtree-latin-400-normal.woff?url";
import figtreeBoldUrl from "@fontsource/figtree/files/figtree-latin-600-normal.woff?url";
import logo from "@/assets/logos/logo-completo.webp.asset.json";
import { CONTACTO_EMAIL, SITE_URL, VIDEOLLAMADA_URL } from "@/lib/config";
import { euros, type CalculoPresupuesto, type Respuestas } from "@/lib/presupuesto";

type Automatico = Extract<CalculoPresupuesto, { tipo: "automatico" }>;

const hex = (h: string) =>
  rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const MORADO = hex("#362C59");
const TINTA = hex("#2B2533");
const MEDIO = hex("#595799");
const CREMA = hex("#F6F1E7");
const PIEDRA = hex("#D9CDBA");
const MOSTAZA = hex("#D9A441");

async function bytes(url: string) {
  return new Uint8Array(await (await fetch(url)).arrayBuffer());
}

async function logoPng() {
  const img = new Image();
  img.src = logo.url;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  c.getContext("2d")!.drawImage(img, 0, 0);
  const b = await new Promise<Blob>((r) => c.toBlob((x) => r(x!), "image/png"));
  return new Uint8Array(await b.arrayBuffer());
}

function partir(texto: string, fuente: PDFFont, tam: number, ancho: number) {
  const lineas: string[] = [];
  let actual = "";
  for (const palabra of texto.split(/\s+/)) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (fuente.widthOfTextAtSize(prueba, tam) > ancho && actual) {
      lineas.push(actual);
      actual = palabra;
    } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

export async function crearPdfPresupuesto(opts: {
  nombre: string;
  resumen: string;
  respuestas: Respuestas;
  calculo: Automatico;
}): Promise<Blob> {
  const { nombre, resumen, respuestas, calculo } = opts;
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const [fT, fN, fB, png] = await Promise.all([
    bytes(frauncesUrl), bytes(figtreeUrl), bytes(figtreeBoldUrl), logoPng(),
  ]);
  const titulo = await doc.embedFont(fT, { subset: true });
  const normal = await doc.embedFont(fN, { subset: true });
  const negrita = await doc.embedFont(fB, { subset: true });
  const imagen = await doc.embedPng(png);
  doc.setTitle(`Estimación orientativa · ${nombre}`);
  doc.setAuthor("Guion Propio");

  const W = 595.28, H = 841.89, M = 50, ANCHO = W - 2 * M, PIE = 70;
  let page: PDFPage = doc.addPage([W, H]);
  let y = H - M;
  const fondo = (p: PDFPage) => p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: CREMA });
  fondo(page);

  const espacio = (alto: number) => {
    if (y - alto < PIE) {
      page = doc.addPage([W, H]);
      fondo(page);
      y = H - M;
    }
  };
  const parrafo = (t: string, f = normal, tam = 10.5, color = TINTA, x = M, ancho = ANCHO) => {
    for (const l of partir(t, f, tam, ancho)) {
      espacio(tam * 1.5);
      page.drawText(l, { x, y: y - tam, size: tam, font: f, color });
      y -= tam * 1.5;
    }
  };
  const fila = (izq: string, der: string, f: PDFFont, tam: number, sangria = 0, color = TINTA, linea = true) => {
    espacio(tam * 2.2);
    page.drawText(izq, { x: M + sangria, y: y - tam, size: tam, font: f, color });
    page.drawText(der, { x: M + ANCHO - negrita.widthOfTextAtSize(der, tam), y: y - tam, size: tam, font: negrita, color: MORADO });
    y -= tam * 1.8;
    if (linea) page.drawLine({ start: { x: M, y }, end: { x: M + ANCHO, y }, thickness: 0.5, color: PIEDRA });
    y -= tam * 0.6;
  };

  // Enlace activo: anotación Link sobre el rectángulo del texto
  const enlace = (url: string, x: number, yBase: number, ancho: number, alto: number) => {
    const ctx = doc.context;
    const ref = ctx.register(
      ctx.obj({
        Type: "Annot",
        Subtype: "Link",
        Rect: [x, yBase, x + ancho, yBase + alto],
        Border: [0, 0, 0],
        A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
      }),
    );
    const prev = page.node.lookup(PDFName.of("Annots"));
    const arr = prev instanceof PDFArray ? prev : PDFArray.withContext(ctx);
    arr.push(ref);
    page.node.set(PDFName.of("Annots"), arr);
  };

  // Cabecera: logo, nombre y fecha
  const lh = 46, lw = (imagen.width / imagen.height) * lh;
  page.drawImage(imagen, { x: M, y: y - lh, width: lw, height: lh });
  const fecha = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  page.drawText(fecha, { x: M + ANCHO - normal.widthOfTextAtSize(fecha, 10), y: y - 26, size: 10, font: normal, color: MEDIO });
  y -= lh + 28;

  parrafo(`Tu presupuesto orientativo, ${nombre}`, titulo, 22, MORADO);
  y -= 4;
  const espacioTxt =
    respuestas.tiene_espacio === "Ya tengo espacio"
      ? respuestas.espacio_concreto === "Otro espacio" ? respuestas.otro_espacio.trim() : respuestas.espacio_concreto
      : respuestas.tiene_espacio ? "Espacio por buscar" : "";
  const unir = (xs: string[]) => xs.map((x) => x.trim()).filter(Boolean).join(" · ");
  const linea1 = unir([respuestas.tipo_celebracion, respuestas.tematica, respuestas.fecha]);
  const linea2 = unir([respuestas.tamano, respuestas.duracion, respuestas.zona, espacioTxt]);
  const linea3 = unir([respuestas.servicio, respuestas.nivel_tematica ? `Nivel de temática: ${respuestas.nivel_tematica}` : ""]);
  parrafo(linea1);
  parrafo(linea2);
  parrafo(linea3);
  void resumen;
  y -= 14;

  fila("Honorarios de organización", euros(calculo.honorarios), negrita, 11);
  fila("Proveedores estimados", euros(calculo.proveedores), negrita, 11);
  if (respuestas.servicios_estimar.includes("Catering")) fila("Catering", euros(calculo.catering), normal, 10, 14, MEDIO, false);
  if (respuestas.servicios_estimar.includes("Música o DJ")) fila("Música o DJ", euros(calculo.dj), normal, 10, 14, MEDIO, false);
  y -= 8;

  espacio(52);
  page.drawRectangle({ x: M, y: y - 46, width: ANCHO, height: 46, borderColor: MORADO, borderWidth: 1, color: CREMA });
  page.drawText("Precio orientativo total", { x: M + 14, y: y - 28, size: 13, font: negrita, color: TINTA });
  const total = euros(calculo.total);
  page.drawText(total, { x: M + ANCHO - 14 - negrita.widthOfTextAtSize(total, 22), y: y - 31, size: 22, font: negrita, color: MORADO });
  y -= 64;

  if (calculo.personasCatering !== null) {
    parrafo(`Estimación de catering calculada sobre ${calculo.personasCatering} personas dentro del tramo seleccionado.`);
    y -= 6;
  }
  if (calculo.avisoCatering) {
    parrafo(calculo.avisoCatering);
    y -= 6;
  }
  if (calculo.pendientes.length > 0) {
    y -= 4;
    parrafo("Pendiente de definir", negrita, 12);
    for (const p of calculo.pendientes.map((t) => t.replace(/: A definir/, ": a definir"))) {
      const lineas = partir(p, normal, 10.5, ANCHO - 14);
      espacio(15.75);
      page.drawCircle({ x: M + 4, y: y - 7, size: 1.6, color: TINTA });
      lineas.forEach((l) => {
        espacio(15.75);
        page.drawText(l, { x: M + 14, y: y - 10.5, size: 10.5, font: normal, color: TINTA });
        y -= 15.75;
      });
    }
    y -= 5;
    parrafo("Estos conceptos no están sumados en el precio orientativo total.");
    y -= 6;
  }
  parrafo("Importes sin IVA. El IVA y los impuestos aplicables se detallarán en el presupuesto final.");
  y -= 10;

  // Enlace de videollamada, justo antes del aviso legal
  parrafo("¿Lo vemos con calma? Reserva una videollamada de 30 minutos, sin coste y sin compromiso:");
  const textoEnlace = "calendar.app.google/5HnJ9RCV3mjGxWSo9";
  espacio(15.75);
  const anchoEnlace = normal.widthOfTextAtSize(textoEnlace, 10.5);
  page.drawText(textoEnlace, { x: M, y: y - 10.5, size: 10.5, font: normal, color: MORADO });
  page.drawLine({
    start: { x: M, y: y - 12.5 },
    end: { x: M + anchoEnlace, y: y - 12.5 },
    thickness: 0.6,
    color: MOSTAZA,
  });
  page.link(VIDEOLLAMADA_URL, { x: M, y: y - 13, width: anchoEnlace, height: 14 });  y -= 15.75;
  y -= 10;

  const aviso =
    "Esta estimación es orientativa y no vinculante. No constituye un presupuesto, contrato ni compromiso de precio. El importe final dependerá de la fecha, disponibilidad, proveedores, necesidades concretas del evento y alcance definitivo del servicio. Las cantidades correspondientes a proveedores son estimaciones y se confirmarán con presupuestos reales.";
  const lAviso = partir(aviso, normal, 10, ANCHO - 28);
  const altoAviso = lAviso.length * 15 + 20;
  espacio(altoAviso);
  page.drawRectangle({ x: M, y: y - altoAviso, width: ANCHO, height: altoAviso, color: hex("#EFE7D8") });
  page.drawRectangle({ x: M, y: y - altoAviso, width: 4, height: altoAviso, color: MOSTAZA });
  let ya = y - 10;
  for (const l of lAviso) {
    page.drawText(l, { x: M + 16, y: ya - 10, size: 10, font: normal, color: TINTA });
    ya -= 15;
  }
  y -= altoAviso;

  // Pie en todas las páginas
  const web = SITE_URL.replace(/^https?:\/\//, "");
  const pie = `Guion Propio · ${web} · ${CONTACTO_EMAIL}`;
  for (const p of doc.getPages()) {
    p.drawLine({ start: { x: M, y: 46 }, end: { x: M + ANCHO, y: 46 }, thickness: 0.5, color: PIEDRA });
    p.drawText(pie, { x: (W - normal.widthOfTextAtSize(pie, 9)) / 2, y: 30, size: 9, font: normal, color: MEDIO });
  }

  const out = await doc.save();
  return new Blob([out as BlobPart], { type: "application/pdf" });
}

export function descargarBlob(blob: Blob, nombreArchivo: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombreArchivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
