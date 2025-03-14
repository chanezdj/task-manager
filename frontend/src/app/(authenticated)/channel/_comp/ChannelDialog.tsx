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
import { useChannelDialog } from "../view-model";  // Utilisation du hook de gestion des channels

interface ChannelDialogProps {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
  channel?: { id: number; name: string } | null;  // Paramètre pour le channel
}

const ChannelDialog: React.FC<ChannelDialogProps> = ({
  open,
  onOpenChange,
  onSuccess,
  channel,
}) => {
  const { register, handleSubmit, onSubmit, errors, isLoading } =
    useChannelDialog(channel);  // Utilisation du hook pour la gestion des channels

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{channel ? "Edit Channel" : "New Channel"}</DialogTitle>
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
            placeholder="Channel Name"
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
              {isLoading ? "Saving..." : channel ? "Save Changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ChannelDialog;
