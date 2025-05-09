"use client";

import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Download } from "lucide-react";

export default function ExportPDFButton() {
  const exportToPDF = async () => {
    const element = document.getElementById("dashboard-to-export");
    if (!element) return;

    const pdf = new jsPDF("p", "mm", "a4"); // Format standard A4
    const margin = 10; // Marge réduite pour maximiser l'espace
    const pageWidth = pdf.internal.pageSize.getWidth() - 2 * margin;
    const pageHeight = pdf.internal.pageSize.getHeight() - 2 * margin;

    const canvas = await html2canvas(element, {
      scale: 1.5, // Équilibre qualité/performance
      logging: false,
      useCORS: true,
    });

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let position = 0;
    let remainingHeight = imgHeight;

    while (remainingHeight > 0) {
      const sectionHeight = Math.min(remainingHeight, pageHeight);
      const croppedCanvas = document.createElement("canvas");
      const ctx = croppedCanvas.getContext("2d");

      if (!ctx) return;

      croppedCanvas.width = canvas.width;
      croppedCanvas.height = sectionHeight * (canvas.height / imgHeight);

      ctx.drawImage(
        canvas,
        0,
        position * (canvas.height / imgHeight),
        canvas.width,
        sectionHeight * (canvas.height / imgHeight),
        0,
        0,
        canvas.width,
        sectionHeight * (canvas.height / imgHeight)
      );

      const imgData = croppedCanvas.toDataURL("image/png", 1.0);

      if (position > 0) pdf.addPage();

      pdf.addImage(
        imgData,
        "PNG",
        margin,
        margin,
        pageWidth,
        sectionHeight,
        undefined,
        "FAST"
      );

      remainingHeight -= sectionHeight;
      position += sectionHeight;
    }

    pdf.save("dashboard.pdf");
  };

  return (
    <button
      onClick={exportToPDF}
      className="flex items-center justify-center gap-2 px-4 dark:text-gray-900 py-2 w-28 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors"
    >
      <Download className="h-4 w-4" />
      <span className="text-sm font-medium">Export</span>
    </button>
  );
}
