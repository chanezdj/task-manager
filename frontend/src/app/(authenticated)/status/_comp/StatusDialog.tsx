"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { useStatusDialog } from "../view-model"; // Changer le hook de typeActivity à status

interface StatusDialogProps {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
  status?: { id: number; name: string; color: string } | null; // Change typeActivity à status
}

const StatusDialog: React.FC<StatusDialogProps> = ({
  open,
  onOpenChange,
  onSuccess,
  status,
}) => {
  const { register, handleSubmit, onSubmit, errors, isLoading } =
    useStatusDialog(status); // Utilisation du hook pour les statuts

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{status ? "Edit Status" : "New Status"}</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit((data) =>
            onSubmit(data, onOpenChange, onSuccess)
          )}
          className="space-y-4"
        >
          <Input
            {...register("name")}
            type="text"
            placeholder="Status Name"
            className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
          ${
            errors.name
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-gray-300"
          } 
          focus:border-gray-500`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}

          <Input type="color" {...register("color")} />
          {errors.color && (
            <p className="text-red-500 text-sm">{errors.color.message}</p>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              type="button"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : status ? "Save Changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default StatusDialog;
console.log(StatusDialog); // Vérifiez ce que ce log retourne
