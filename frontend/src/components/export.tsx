"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";

interface ExportButtonProps {
  data: object[];
  fileName?: string;
  columns?: string[];
}

export default function ExportButton({
  data,
  fileName = "export",
}: ExportButtonProps) {
  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Feuille1");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, `${fileName}.xlsx`);
  };

  return (
    <Button onClick={handleExport} variant="outline" className="bg-gray-300">
      <Download className="mr-2 h-4 w-4" />
      Export
    </Button>
  );
}
