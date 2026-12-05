import type { History, Patient } from "../../types";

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

  if (!printWindow) {
    return false;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>Medición óptica</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 35px;
            color: #222;
          }

          h1, h2 {
            margin-bottom: 8px;
          }

          .muted {
            color: #666;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th, td {
            border: 1px solid #ccc;
            padding: 12px;
            text-align: center;
          }

          th {
            background: #f1f1f1;
          }

          @media print {
            body {
              padding: 0;
            }
          }
        </style>
      </head>

      <body>
        <h1>Madox - Medición óptica</h1>
        <p class="muted">Expediente del paciente</p>

        <h2>
          ${escapeHtml(patient.name_patient)}
          ${escapeHtml(patient.last_name_patient)}
        </h2>

        <p>Edad: ${
          patient.age_patient !== null && patient.age_patient !== undefined
            ? `${patient.age_patient} años`
            : "-"
        }</p>
        <p>Carnet: ${escapeHtml(patient.carnet_patient ?? "-")}</p>
        <p>Teléfono: ${escapeHtml(patient.phone_patient ?? "-")}</p>
        <p>Fecha de medición: ${formatDate(history.fecha_register)}</p>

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

        <p>
          <strong>Adición:</strong>
          ${value(history.adicion)}
        </p>

        <p><strong>Observaciones:</strong></p>
        <p>${escapeHtml(history.observaciones ?? "-")}</p>

        <script>
          window.onload = () => window.print();
        </script>
      </body>
    </html>
  `);

  printWindow.document.close();

  return true;
}