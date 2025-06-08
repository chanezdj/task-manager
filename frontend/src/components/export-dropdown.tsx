import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/Button";
import { Download, ChevronDown } from "lucide-react";
import {
  exportCSV,
  exportExcel,
  exportPDF,
  exportWord,
} from "@/components/export";
import { TaskData } from "@/app/(authenticated)/tasks/model";
import { ActivityData } from "@/app/(authenticated)/activities/model";

type ExportDropdownProps =
  | { type: "tasks"; data: TaskData[]; filename: string }
  | { type: "activities"; data: ActivityData[]; filename: string };

export const ExportDropdown = ({
  data,
  filename,
  type,
}: ExportDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-9 flex bg-gray-200 items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => exportCSV(data, filename)}>
          CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => exportExcel(data, filename)}>
          Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => exportPDF(data, filename, type)}>
          PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => exportWord(data, filename)}>
          Word
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
