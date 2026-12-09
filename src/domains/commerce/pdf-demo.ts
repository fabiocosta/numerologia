import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

import type { AnalysisRecord } from "./types";

/**
 * Demonstration PDF only. It must never claim to be a personal calculated report
 * while the methodological gate blocks live results.
 */
export async function buildDemonstrationPdf(analysis: AnalysisRecord): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const font = await pdf.embedFont(StandardFonts.TimesRoman);
  const bold = await pdf.embedFont(StandardFonts.TimesRomanBold);

  const ink = rgb(0.15, 0.15, 0.14);
  const muted = rgb(0.4, 0.4, 0.38);
  const accent = rgb(0.2, 0.3, 0.26);

  let y = 780;
  const write = (text: string, size = 12, useBold = false) => {
    page.drawText(text, {
      x: 50,
      y,
      size,
      font: useBold ? bold : font,
      color: ink,
    });
    y -= size + 10;
  };

  write("Numerología", 22, true);
  write("Mapa numerológico — demostración", 16, true);
  y -= 8;
  page.drawText("DOCUMENTO DE DEMOSTRACIÓN — NO ES UN INFORME PERSONAL CALCULADO", {
    x: 50,
    y,
    size: 10,
    font: bold,
    color: rgb(0.65, 0.48, 0.26),
  });
  y -= 28;

  write(`Nombre: ${analysis.fullBirthName}`);
  write(`Fecha de nacimiento: ${analysis.birthDate}`);
  write(`Análisis: ${analysis.id}`);
  y -= 12;
  write("Estructura del mapa (siete indicadores)", 14, true);
  for (const name of [
    "Expresión",
    "Alma",
    "Personalidad",
    "Camino de Vida",
    "Ciclos de Vida",
    "Pináculos",
    "Desafíos",
  ]) {
    write(`• ${name}: resultado pendiente de autorización metodológica`);
  }

  y -= 16;
  write("Interpretaciones", 14, true);
  write("Las interpretaciones personales se incluirán cuando el cálculo esté autorizado.");
  write("Este PDF valida solo la estructura visual y de entrega del producto.");
  y -= 20;
  page.drawText("Versión metodológica / de cálculo: no publicada (P20 pendiente).", {
    x: 50,
    y,
    size: 10,
    font,
    color: muted,
  });
  y -= 40;
  page.drawRectangle({
    x: 50,
    y: y - 10,
    width: 495,
    height: 36,
    color: rgb(0.96, 0.95, 0.91),
    borderColor: accent,
    borderWidth: 1,
  });
  page.drawText("Acceso comercial al PDF personal permanece bloqueado hasta la liberación del motor.", {
    x: 58,
    y: y + 4,
    size: 10,
    font,
    color: accent,
  });

  return pdf.save();
}
