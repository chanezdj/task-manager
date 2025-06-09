import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { ReactNode } from "react";

interface TableHistoriqueProps {
  title: string;
  columns: string[];
  data: ReactNode[][];
}

export default function TableHistorique({
  title,
  columns,
  data = [],
}: TableHistoriqueProps) {
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="border rounded-md overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-300 dark:bg-gray-700 ">
            <TableRow>
              {columns.map((col, index) => (
                <TableHead key={index}>{col}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <TableCell key={cellIndex}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="text-center text-gray-500"
                >
                  No data available.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
