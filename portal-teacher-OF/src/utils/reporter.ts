import fs from "fs";
import PDFDocument from "pdfkit";

interface ReportData {
    titulo: string;
    tiempo: number;
    resultado: string;
    mensaje: string;
    recomendacion: string;
}

export const generarPDF = (
    data: ReportData,
    fileName = "reporte-login.pdf"
) => {
    const doc = new PDFDocument();
    const stream = fs.createWriteStream(fileName);
    doc.pipe(stream);

    // ✅ Usa Helvetica para evitar caracteres raros
    doc.font("Helvetica-Bold").fontSize(18).text("Informe de Autenticación", {
        align: "center",
    });
    doc.moveDown();

    doc.font("Helvetica").fontSize(12);
    doc.text(`Caso: ${data.titulo}`);
    doc.text(`Tiempo de respuesta: ${data.tiempo} ms`);
    doc.text(`Resultado: ${data.resultado}`);
    doc.text(`Mensaje: ${data.mensaje}`);
    doc.text(`Recomendación: ${data.recomendacion}`);

    doc.end();

    stream.on("finish", () => {
        console.log(`📑 Informe generado en ${fileName}`);
    });
};
