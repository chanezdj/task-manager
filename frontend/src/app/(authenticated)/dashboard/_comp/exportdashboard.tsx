"use client";

import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Download } from "lucide-react";

export default function ExportPDFButton() {
  const exportToPDF = async () => {
    const element = document.getElementById("dashboard-to-export");
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2, // meilleure qualité
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", [200,330]);

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Ajouter une marge de 10mm autour des bords
    const margin = 10; 
    const imgWidth = pageWidth - 2 * margin;  // réduire la largeur de l'image pour ajouter la marge
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = margin; // position initiale avec la marge

    pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight); // appliquer la marge à l'image
    heightLeft -= pageHeight - 2 * margin;  // ajuster la hauteur restante en fonction de la marge

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight); // appliquer la marge à l'image
      heightLeft -= pageHeight - 2 * margin;
    }

    pdf.save("dashboard.pdf");
  };

  return (
    <button
    onClick={exportToPDF}
    className="flex items-center justify-center gap-2 px-4 dark:text-gray-900 py-2 w-28 bg-gray-300 text-gary rounded hover:bg-gray-700 transition"
  >
    <Download className="h-4 w-4" />
    <span className="text-sm font-medium">Export</span>
  </button>
  
  );
}
