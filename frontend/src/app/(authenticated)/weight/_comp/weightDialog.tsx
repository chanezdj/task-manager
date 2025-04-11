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
import { useWeightDialog } from "../view-model";

interface WeightDialogProps {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
  weight?: {
    id: number;
    name: string;
    from: number;
    to: number;
    color: string;
  } | null;
}

const WeightDialog: React.FC<WeightDialogProps> = ({
  open,
  onOpenChange,
  onSuccess,
  weight,
}) => {
  const { register, handleSubmit, onSubmit, errors, isLoading } =
    useWeightDialog(weight);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{weight ? "Edit Weight" : "New Weight"}</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit((data) =>
            onSubmit(data, onOpenChange, onSuccess)
          )}
          className="space-y-4"
        >
          <Input {...register("name")} placeholder="Weight Name" />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}

          <div className="flex space-x-4">
            <div className="w-1/2">
              <Input type="number" {...register("from")} placeholder="From" />
              {errors.from && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.from.message}
                </p>
              )}
            </div>
            <div className="w-1/2">
              <Input type="number" {...register("to")} placeholder="To" />
              {errors.to && (
                <p className="text-red-500 text-sm mt-1">{errors.to.message}</p>
              )}
            </div>
          </div>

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
              {isLoading ? "Saving..." : weight ? "Save Changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WeightDialog;
