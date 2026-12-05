import { jsPDF } from "jspdf";
import type { History, Patient } from "../../types";

interface PatientPDFProps {
  patient: Patient;
  history: History;
}

export default function PatientPDF({ patient, history }: PatientPDFProps) {
  const formatDate = (date: string) =>
    new Date(`${date.split("T")[0]}T00:00:00`).toLocaleDateString("es-BO");

  const value = (number: number | null) =>
    number === null ? "-" : String(number);

  const downloadPDF = () => {
    const pdf = new jsPDF();

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(20);
    pdf.text("Madox - Medicion optica", 20, 20);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    pdf.text("EXPEDIENTE DEL PACIENTE", 20, 32);

    pdf.setFont("helvetica", "bold");
    pdf.text("Paciente:", 20, 45);
    pdf.setFont("helvetica", "normal");
    pdf.text(`${patient.name_patient} ${patient.last_name_patient}`, 48, 45);

    pdf.setFont("helvetica", "bold");
    pdf.text("Edad:", 20, 53);
    pdf.setFont("helvetica", "normal");
    pdf.text(
      patient.age_patient !== null && patient.age_patient !== undefined
        ? `${patient.age_patient} años`
        : "-",
      48,
      53,
    );

    pdf.setFont("helvetica", "bold");
    pdf.text("Carnet:", 20, 61);
    pdf.setFont("helvetica", "normal");
    pdf.text(patient.carnet_patient ?? "-", 48, 61);

    pdf.setFont("helvetica", "bold");
    pdf.text("Telefono:", 20, 69);
    pdf.setFont("helvetica", "normal");
    pdf.text(patient.phone_patient ?? "-", 48, 69);

    pdf.setFont("helvetica", "bold");
    pdf.text("Fecha de medicion:", 20, 81);
    pdf.setFont("helvetica", "normal");
    pdf.text(formatDate(history.fecha_register), 62, 81);

    pdf.setFont("helvetica", "bold");
    pdf.text("MEDIDAS OPTICAS", 20, 98);

    const startX = 20;
    const startY = 108;
    const colWidths = [55, 55, 55];
    const rowHeight = 12;

    const rows = [
      ["Medida", "Ojo derecho (OD)", "Ojo izquierdo (OI)"],
      ["Esfera", value(history.esfera_od), value(history.esfera_oi)],
      ["Cilindro", value(history.cilindro_od), value(history.cilindro_oi)],
      ["Eje", value(history.eje_od), value(history.eje_oi)],
    ];

    rows.forEach((row, rowIndex) => {
      let x = startX;
      const y = startY + rowIndex * rowHeight;

      row.forEach((cell, colIndex) => {
        pdf.setDrawColor(180);
        pdf.rect(x, y, colWidths[colIndex], rowHeight);

        pdf.setFont("helvetica", rowIndex === 0 ? "bold" : "normal");
        pdf.setFontSize(9);
        pdf.text(cell, x + 3, y + 8);

        x += colWidths[colIndex];
      });
    });

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.text("Adicion:", 20, 166);

    pdf.setFont("helvetica", "normal");
    pdf.text(value(history.adicion), 42, 166);

    pdf.setFont("helvetica", "bold");
    pdf.text("Observaciones:", 20, 181);

    pdf.setFont("helvetica", "normal");

    const observations = pdf.splitTextToSize(history.observaciones || "-", 165);

    pdf.text(observations, 20, 190);

    const fileName =
      `Madox_${patient.name_patient}_${patient.last_name_patient}_` +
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