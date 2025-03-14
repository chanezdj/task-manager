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
import { usePriorityDialog } from "../view-model";  // Utilisation du hook de priorité

interface PriorityDialogProps {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
  priority?: { id: number; name: string } | null;  // Paramètre pour la priorité
}

const PriorityDialog: React.FC<PriorityDialogProps> = ({
  open,
  onOpenChange,
  onSuccess,
  priority,
}) => {
  const { register, handleSubmit, onSubmit, errors, isLoading } =
    usePriorityDialog(priority);  // Utilisation du hook pour la gestion des priorités

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{priority ? "Edit Priority" : "New Priority"}</DialogTitle>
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
            placeholder="Priority Name"
            className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
          ${errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-gray-300"} 
          focus:border-gray-500`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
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
              {isLoading ? "Saving..." : priority ? "Save Changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PriorityDialog;
