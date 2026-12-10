import { jsPDF } from "jspdf";
import type { History, Patient } from "../../types";
import {
  LOGO_URL,
  WHATSAPP_URL,
  DIRECCION,
  CELULAR_OPTICA,
} from "../../helpers/constans";

type Dato = string | number | null | undefined;

// Campos de la hoja que todavía no existen en History.
// Lo que no se envíe queda en blanco para llenarlo a mano.
export interface OrderData {
  numero?: Dato;
  esfera_cerca_od?: Dato;
  esfera_cerca_oi?: Dato;
  cilindro_cerca_od?: Dato;
  cilindro_cerca_oi?: Dato;
  eje_cerca_od?: Dato;
  eje_cerca_oi?: Dato;
  dip_lejos?: Dato;
  dip_cerca?: Dato;
  dnp_od?: Dato;
  dnp_oi?: Dato;
  tratamiento?: string;
  montura?: string;
  total?: Dato;
  a_cuenta?: Dato;
  saldo?: Dato;
  fecha_entrega?: string;
  hora_entrega?: string;
}

interface PatientPDFProps {
  patient: Patient;
  history: History;
  order?: OrderData;
}

const texto = (v: Dato) => (v === null || v === undefined ? "" : String(v));

// Esfera, cilindro y adición: signo y dos decimales (+1.50, -0.75)
const dioptria = (v: Dato) => {
  if (v === null || v === undefined || v === "") return "";
  const n = Number(v);
  if (Number.isNaN(n)) return String(v);
  return `${n > 0 ? "+" : ""}${n.toFixed(2)}`;
};

const eje = (v: Dato) => (texto(v) === "" ? "" : `${texto(v)}°`);

const formatDate = (date?: string) =>
  date
    ? new Date(`${date.split("T")[0]}T00:00:00`).toLocaleDateString("es-BO")
    : "";

async function loadImage(url: string): Promise<string | null> {
  if (!url) return null;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.warn("No se pudo cargar la imagen:", url, error);
    return null;
  }
}

// Inserta la imagen sin deformarla, dentro de un área máxima
function addImageFit(
  pdf: jsPDF,
  data: string | null,
  x: number,
  y: number,
  maxW: number,
  maxH: number,
) {
  if (!data) return;
  const { width, height, fileType } = pdf.getImageProperties(data);
  const scale = Math.min(maxW / width, maxH / height);
  pdf.addImage(data, fileType, x, y, width * scale, height * scale);
}

// Texto que reduce su tamaño si no cabe
function fitText(
  pdf: jsPDF,
  value: string,
  x: number,
  y: number,
  maxW: number,
  size = 10,
) {
  if (!value) return;
  let s = size;
  pdf.setFontSize(s);
  while (pdf.getTextWidth(value) > maxW && s > 6) pdf.setFontSize((s -= 0.5));
  pdf.text(value, x, y, { maxWidth: maxW });
}

// Etiqueta + línea para escribir + valor
function field(
  pdf: jsPDF,
  label: string,
  value: string,
  x: number,
  y: number,
  endX: number,
) {
  pdf.setFontSize(9);
  pdf.text(label, x, y);
  const start = x + pdf.getTextWidth(label) + 1;
  pdf.line(start, y + 0.5, endX, y + 0.5);
  fitText(pdf, value, start + 1, y - 0.3, endX - start - 2);
}

function table(
  pdf: jsPDF,
  x: number,
  y: number,
  widths: number[],
  rows: string[][],
  mergeLast = false,
) {
  const h = 10;
  let cx = x;
  widths.forEach((w, col) => {
    rows.forEach((row, i) => {
      const merged = mergeLast && col === widths.length - 1;
      if (merged && i === 2) return;
      const cellH = merged && i === 1 ? h * 2 : h;
      pdf.rect(cx, y + i * h, w, cellH);
      pdf.setFont("helvetica", i === 0 ? "bold" : "normal");
      pdf.setFontSize(9);
      if (col === 0) {
        pdf.text(row[col], cx + 9, y + i * h + 6.3);
      } else {
        pdf.text(row[col], cx + w / 2, y + i * h + (cellH / 2 + 1.3), {
          align: "center",
        });
      }
    });
    cx += widths[col];
  });
  pdf.setFont("helvetica", "normal");
}

interface Images {
  logo: string | null;
  whatsapp: string | null;
}

function contacto(pdf: jsPDF, img: Images, x: number, y: number, gap: number) {
  pdf.setFontSize(9);
  pdf.text(`Dirección: ${DIRECCION}`, x, y);
  const cel = `Celular: ${CELULAR_OPTICA}`;
  pdf.text(cel, x, y + gap);
  addImageFit(
    pdf,
    img.whatsapp,
    x + pdf.getTextWidth(cel) + 3,
    y + gap - 3.2,
    4,
    4,
  );
}

function drawCopy(
  pdf: jsPDF,
  ox: number,
  img: Images,
  patient: Patient | null,
  history: History | null,
  order: OrderData,
) {
  const x = ox + 8;
  const W = 123.7;
  const right = x + W;
  const nombre = patient
    ? `${patient.name_patient} ${patient.last_name_patient}`
    : "";

  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(80);
  pdf.setDrawColor(140);
  pdf.setLineWidth(0.2);

  // Encabezado
  addImageFit(pdf, img.logo, x + 2, 11, 36, 22);
  contacto(pdf, img, x + 40, 13, 6);
  field(pdf, "No de orden:", texto(order.numero), x + 40, 25, x + 98);
  field(pdf, "Fecha:", formatDate(history?.fecha_register), x + 40, 31, x + 98);
  pdf.line(x, 37, right, 37);

  pdf.setFontSize(11);
  pdf.text("PRESCRIPCION DE LENTES", x + W / 2, 46, { align: "center" });

  field(pdf, "NOMBRE:", nombre, x, 59, right);
  field(
    pdf,
    "EDAD:",
    texto(
      (patient as (Patient & { age_patient?: number | null }) | null)
        ?.age_patient,
    ),
    x,
    67,
    x + 36,
  );
  field(pdf, "CELULAR:", texto(patient?.phone_patient), x + 37, 67, right);

  // Tipo de lente: casillas para marcar a mano
  pdf.setFontSize(10);
  pdf.rect(x, 73, 4.5, 4.5);
  pdf.text("LEJOS", x + 7, 77);
  pdf.rect(x + 34, 73, 4.5, 4.5);
  pdf.text("CERCA", x + 41, 77);

  const cols = [24, 24.5, 25, 25, 25.2];
  table(
    pdf,
    x,
    82,
    cols,
    [
      ["", "Esfera", "Cilindro", "Eje", "ADD"],
      [
        "OD",
        dioptria(history?.esfera_od),
        dioptria(history?.cilindro_od),
        eje(history?.eje_od),
        dioptria(history?.adicion),
      ],
      [
        "OI",
        dioptria(history?.esfera_oi),
        dioptria(history?.cilindro_oi),
        eje(history?.eje_oi),
        "",
      ],
    ],
    true,
  );

  // DIP / DNP
  const dips: [string, Dato, number][] = [
    ["DIP LEJOS", order.dip_lejos, 30],
    ["DIP CERCA", order.dip_cerca, 31],
    ["DNP OD", order.dnp_od, 31],
    ["DNP OI", order.dnp_oi, 31.7],
  ];
  let dx = x;
  dips.forEach(([label, v, w]) => {
    pdf.rect(dx, 118, w, 9);
    pdf.setFontSize(9);
    pdf.text(label, dx + 1.5, 123.5);
    const used = pdf.getTextWidth(label) + 3;
    fitText(pdf, texto(v), dx + used, 123.5, w - used - 1);
    dx += w;
  });

  pdf.setFontSize(10);
  pdf.text("TRATAMIENTO:", x, 138);
  fitText(pdf, order.tratamiento ?? "", x + 31, 138, W - 31);
  pdf.setFontSize(10);
  pdf.text("MONTURA:", x, 148);
  fitText(pdf, order.montura ?? "", x + 31, 148, W - 31);

  // Línea de corte
  pdf.setLineDashPattern([0.6, 0.8], 0);
  pdf.line(ox + 2, 178, ox + 137.7, 178);
  pdf.setLineDashPattern([], 0);

  // Talón
  addImageFit(pdf, img.logo, x, 183, 38, 27);
  const tx = x + 42;
  contacto(pdf, img, tx, 186, 5.5);
  field(pdf, "Total:", texto(order.total), tx, 198, tx + 28);
  field(pdf, "A/C", texto(order.a_cuenta), tx + 28, 198, tx + 54);
  field(pdf, "SALDO", texto(order.saldo), tx + 54, 198, right);
  field(pdf, "Nombre:", nombre, tx, 204.5, right);
  field(
    pdf,
    "Fecha de entrega:",
    formatDate(order.fecha_entrega),
    tx,
    211,
    tx + 58,
  );
  field(pdf, "Hora:", order.hora_entrega ?? "", tx + 58, 211, right);
}

export default function PatientPDF({
  patient,
  history,
  order = {},
}: PatientPDFProps) {
  const downloadPDF = async () => {
    // Carta horizontal: 279.4 x 215.9 mm, dos copias
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "letter",
    });

    const [logo, whatsapp] = await Promise.all([
      loadImage(LOGO_URL),
      loadImage(WHATSAPP_URL),
    ]);

    // Solo la mitad izquierda se imprime. La derecha queda totalmente en blanco
    // para volver a usar la hoja después.
    drawCopy(pdf, 0, { logo, whatsapp }, patient, history, order);

    // Separación entre las dos copias
    pdf.setDrawColor(120);
    pdf.setLineDashPattern([2, 1.5], 0);
    pdf.line(139.7, 4, 139.7, 212);
    pdf.setLineDashPattern([], 0);

    const fileName =
      `Maddox_${patient.name_patient}_${patient.last_name_patient}_` +
      `${history.fecha_register.split("T")[0]}.pdf`;

    pdf.save(fileName.replace(/\s+/g, "_"));
  };

  return (
    <button
      type="button"
      onClick={downloadPDF}
      className="inline-flex items-center gap-2 rounded-lg border border-red-700 bg-red-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="h-4 w-4"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7 21h10a2 2 0 0 0 2-2V9l-6-6H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 3v6h6M8 15h8m-8 3h8"
        />
      </svg>
      Descargar PDF
    </button>
  );
}
