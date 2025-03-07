"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button"; // ✅ Correction import Button
import { useTypeActivityDialog } from "../view-model";

interface TypeActivityDialogProps {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
  typeActivity?: { id: number; name: string } | null;
}

const TypeActivityDialog: React.FC<TypeActivityDialogProps> = ({
  open,
  onOpenChange,
  onSuccess,
  typeActivity,
}) => {
  // ✅ Passer `typeActivity` au hook
  const { register, handleSubmit, onSubmit, errors, isLoading } =
    useTypeActivityDialog(typeActivity);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {typeActivity ? "Edit Type Activity" : "New Type Activity"}
          </DialogTitle>
        </DialogHeader>

        {/* FORMULAIRE */}
        <form
          onSubmit={handleSubmit((data) =>
            onSubmit(data, onOpenChange, onSuccess)
          )}
          className="space-y-4"
        >
          <Input
            {...register("name")}
            type="text"
            placeholder="Type Activity"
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

          <DialogFooter>
            <Button
              variant="outline"
              type="button"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading
                ? "Saving..."
                : typeActivity
                ? "Save Changes"
                : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TypeActivityDialog;
