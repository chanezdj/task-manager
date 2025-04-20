// components/ExportDropdown.tsx
"use client";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download } from "lucide-react";
import { saveAs } from "file-saver";

type ExportOption = "csv" | "excel" | "pdf" | "word";

interface ExportDropdownProps {
  data: Record<string, any>[]; // ex: exportData
  filename: string;
  columns?: string[];
}

export const ExportDropdown: React.FC<ExportDropdownProps> = ({
  data,
  filename,
  columns,
}) => {
  const exportCSV = async () => {
    const { unparse } = await import("papaparse");
    const csv = unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `${filename}.csv`);
  };

  const exportExcel = async () => {
    const XLSX = await import("xlsx");
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, filename);
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  const exportPDF = async () => {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;

    const doc = new jsPDF();

    const tableHead = columns ?? Object.keys(data[0] || {});
    const tableBody = data.map((row) =>
      tableHead.map((col) => row[col] ?? "")
    );

    autoTable(doc, {
        head: [tableHead],
        body: tableBody,
        startY: 20,
        theme: "grid",
        headStyles: {
          fillColor: [255, 255, 255],
          textColor: [0, 0, 0],
          fontSize: 10,
          halign: "center",
          lineWidth: 0.1,
          lineColor: [0, 0, 0],
        },
        bodyStyles: {
          fontSize: 9,
        },
        styles: {
          overflow: 'linebreak',
          font: "helvetica",
          lineWidth: 0.1,
          lineColor: [0, 0, 0],
        },
        columnStyles: {
          0: { cellWidth: 10 },  // ID
          1: { cellWidth: 15 },  // Title
          2: { cellWidth: 15 },  // Activity
          3: { cellWidth: 15 },  // Type
          4: { cellWidth: 15 },  // Description
          5: { cellWidth: 15 },  // StartDate
          6: { cellWidth: 15 },  // DueDate
          7: { cellWidth: 15 },  // EndDate
          8: { cellWidth: 15},  // Status
          9: { cellWidth: 15},  // Progress
          10: { cellWidth: 15}, // Mandays
          11: { cellWidth: 15}, // Channel
          12: { cellWidth: 15}, // Actor
        }
      });
      
      
    

    doc.save(`${filename}.pdf`);
  };

  const exportWord = async () => {
    const {
      Document,
      Packer,
      Paragraph,
      Table,
      TableRow,
      TableCell,
      TextRun,
    } = await import("docx");

    const doc = new Document({
      sections: [
        {
          children: [
            new Table({
              rows: [
                new TableRow({
                  children: (columns ?? Object.keys(data[0])).map(
                    (key) =>
                      new TableCell({
                        children: [new Paragraph({ text: key })],
                      })
                  ),
                }),
                ...data.map(
                  (row) =>
                    new TableRow({
                      children: (columns ?? Object.keys(row)).map(
                        (key) =>
                          new TableCell({
                            children: [
                              new Paragraph({
                                children: [
                                  new TextRun(row[key]?.toString() ?? ""),
                                ],
                              }),
                            ],
                          })
                      ),
                    })
                ),
              ],
            }),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${filename}.docx`);
  };

  const handleExport = async (type: ExportOption) => {
    switch (type) {
      case "csv":
        await exportCSV();
        break;
      case "excel":
        await exportExcel();
        break;
      case "pdf":
        await exportPDF();
        break;
      case "word":
        await exportWord();
        break;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button variant="outline" className="bg-gray-300">
          <Download className="mr-2 h-4 w-4" /> Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => handleExport("csv")}>
          CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport("excel")}>
          Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport("pdf")}>
          PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport("word")}>
         Word
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
