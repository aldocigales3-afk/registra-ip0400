import { jsPDF } from "jspdf";
import QRCode from "qrcode";

export async function generarCertificado(obra) {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4"
  });

  const qr = await QRCode.toDataURL(obra.folio, {
    width: 300,
    margin: 2,
    errorCorrectionLevel: "H"
  });

  // Fondo blanco
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, 297, 210, "F");

  // Bordes decorativos
  doc.setDrawColor(120, 20, 30);
  doc.setLineWidth(1.2);
  doc.rect(10, 10, 277, 190);

  doc.setLineWidth(0.4);
  doc.rect(14, 14, 269, 182);

  // Encabezado
  doc.setTextColor(120, 20, 30);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("REGISTRA-IP", 148.5, 32, { align: "center" });

  // Título
  doc.setFontSize(27);
  doc.text(
    "Certificado de Registro de Autoría",
    148.5,
    55,
    { align: "center" }
  );

  // Texto principal
  doc.setTextColor(40, 40, 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.text("Se hace constar el registro de la obra:", 148.5, 78, {
    align: "center"
  });

  // Nombre de la obra
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.text(obra.titulo, 148.5, 94, {
    align: "center",
    maxWidth: 230
  });

  // Autor
  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.text("Autor: " + (obra.autor || "No especificado"), 148.5, 111, {
    align: "center"
  });

  // Fecha
  const fecha = obra.fecha
    ? new Date(obra.fecha).toLocaleDateString("es-MX")
    : "No disponible";

  doc.text("Fecha de registro: " + fecha, 148.5, 125, {
    align: "center"
  });

  // Folio
  doc.setFont("helvetica", "bold");
  doc.setTextColor(120, 20, 30);
  doc.setFontSize(16);
  doc.text("Folio: " + obra.folio, 148.5, 145, {
    align: "center"
  });

  // Personalización
  doc.setTextColor(40, 40, 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Registrado por: Aldo Cigales", 30, 178);

  // Código QR
  doc.addImage(qr, "PNG", 235, 150, 35, 35);

  doc.setFontSize(8);
  doc.text("Código QR de verificación", 252.5, 190, {
    align: "center"
  });

  // Descargar PDF
  doc.save("certificado-" + obra.folio + ".pdf");
}