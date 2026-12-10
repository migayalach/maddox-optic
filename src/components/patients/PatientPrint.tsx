import type { History, Patient } from "../../types";
import {
  LOGO_URL,
  WHATSAPP_URL,
  DIRECCION,
  CELULAR_OPTICA,
} from "../../helpers/constans";

const formatDate = (date: string) =>
  new Date(`${date.split("T")[0]}T00:00:00`).toLocaleDateString("es-BO");

const value = (number: number | null) =>
  number === null ? "-" : String(number);

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

export default function PatientPrint(
  patient: Patient,
  history: History,
): boolean {
  const printWindow = window.open("", "_blank");

  if (!printWindow) return false;

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>Expediente óptico - Madox</title>

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            font-family: Arial, Helvetica, sans-serif;
            background: #f3f4f6;
            color: #1f2937;
            margin: 0;
            padding: 35px;
          }

          .document {
            max-width: 800px;
            margin: auto;
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 3px 15px rgba(0,0,0,0.08);
          }

          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 22px;
            border-bottom: 3px solid #0f766e;
          }

          .logo {
            max-width: 160px;
            max-height: 85px;
            object-fit: contain;
          }

          .header-title h1 {
            font-size: 23px;
            margin: 0 0 7px;
            color: #0f766e;
          }

          .header-title p {
            margin: 0;
            color: #6b7280;
            font-size: 13px;
          }

          .section-title {
            font-size: 14px;
            font-weight: bold;
            color: #0f766e;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 28px 0 15px;
          }

          .patient-card {
            background: #f8fafc;
            border: 1px solid #e5e7eb;
            border-radius: 9px;
            padding: 20px;
          }

          .patient-name {
            font-size: 21px;
            font-weight: bold;
            margin: 0 0 18px;
            color: #111827;
          }

          .patient-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
          }

          .info-item span {
            display: block;
            color: #6b7280;
            font-size: 11px;
            text-transform: uppercase;
            margin-bottom: 5px;
          }

          .info-item strong {
            font-size: 14px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
            overflow: hidden;
            border-radius: 8px;
          }

          th {
            background: #0f766e;
            color: white;
            padding: 14px;
            font-size: 13px;
          }

          td {
            border-bottom: 1px solid #e5e7eb;
            padding: 14px;
            text-align: center;
            font-size: 14px;
          }

          td:first-child {
            text-align: left;
            font-weight: bold;
            color: #374151;
          }

          tbody tr:nth-child(even) {
            background: #f8fafc;
          }

          .addition {
            margin-top: 18px;
            padding: 15px 18px;
            background: #f0fdfa;
            border-left: 4px solid #0f766e;
            border-radius: 5px;
            font-size: 14px;
          }

          .observations {
            margin-top: 20px;
            padding: 18px;
            background: #f8fafc;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            min-height: 75px;
          }

          .observations strong {
            display: block;
            color: #0f766e;
            font-size: 13px;
            margin-bottom: 10px;
          }

          .observations p {
            margin: 0;
            font-size: 14px;
            white-space: pre-wrap;
          }

          .footer {
            margin-top: 35px;
            padding-top: 18px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            color: #6b7280;
            font-size: 12px;
          }

          .footer p {
            margin: 7px 0;
          }

          .whatsapp {
            width: 17px;
            height: 17px;
            object-fit: contain;
            vertical-align: middle;
            margin-right: 5px;
          }

          @media print {
            @page {
              size: A4;
              margin: 15mm;
            }

            body {
              background: white;
              padding: 0;
            }

            .document {
              max-width: none;
              padding: 10px;
              box-shadow: none;
              border-radius: 0;
            }

            .patient-card,
            .addition,
            .observations,
            tbody tr:nth-child(even) {
              print-color-adjust: exact;
              -webkit-print-color-adjust: exact;
            }

            th {
              print-color-adjust: exact;
              -webkit-print-color-adjust: exact;
            }
          }
        </style>
      </head>

      <body>
        <main class="document">

          <header class="header">
            <div class="header-title">
              <h1>Madox - Medición óptica</h1>
              <p>Expediente clínico del paciente</p>
            </div>

            <img
              class="logo"
              src="${LOGO_URL}"
              alt="Logo Madox"
            />
          </header>

          <h3 class="section-title">Información del paciente</h3>

          <section class="patient-card">
            <h2 class="patient-name">
              ${escapeHtml(patient.name_patient)}
              ${escapeHtml(patient.last_name_patient)}
            </h2>

            <div class="patient-info">
              <div class="info-item">
                <span>Carnet de identidad</span>
                <strong>${escapeHtml(patient.carnet_patient ?? "-")}</strong>
              </div>

              <div class="info-item">
                <span>Teléfono</span>
                <strong>${escapeHtml(patient.phone_patient ?? "-")}</strong>
              </div>

              <div class="info-item">
                <span>Fecha de medición</span>
                <strong>${formatDate(history.fecha_register)}</strong>
              </div>
            </div>
          </section>

          <h3 class="section-title">Resultados de medición</h3>

          <table>
            <thead>
              <tr>
                <th>Medida</th>
                <th>OD</th>
                <th>OI</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Esfera</td>
                <td>${value(history.esfera_od)}</td>
                <td>${value(history.esfera_oi)}</td>
              </tr>

              <tr>
                <td>Cilindro</td>
                <td>${value(history.cilindro_od)}</td>
                <td>${value(history.cilindro_oi)}</td>
              </tr>

              <tr>
                <td>Eje</td>
                <td>${value(history.eje_od)}</td>
                <td>${value(history.eje_oi)}</td>
              </tr>
            </tbody>
          </table>

          <div class="addition">
            <strong>Adición:</strong>
            ${value(history.adicion)}
          </div>

          <section class="observations">
            <strong>OBSERVACIONES</strong>
            <p>${escapeHtml(history.observaciones ?? "-")}</p>
          </section>

          <footer class="footer">
            <p>${escapeHtml(DIRECCION)}</p>

            <p>
              <img
                class="whatsapp"
                src="${WHATSAPP_URL}"
                alt="WhatsApp"
              />
              ${escapeHtml(CELULAR_OPTICA)}
            </p>

            <p>Madox - Cuidamos tu salud visual</p>
          </footer>

        </main>

        <script>
          window.onload = () => {
            setTimeout(() => window.print(), 500);
          };
        </script>
      </body>
    </html>
  `);

  printWindow.document.close();

  return true;
}