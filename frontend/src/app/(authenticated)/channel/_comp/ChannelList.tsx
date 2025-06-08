"use client";
import {
  useChannelList, // Changez ici pour ChannelList
  useChannelActions, // Changez ici pour ChannelActions
} from "@/app/(authenticated)/channel/view-model"; // Changer en channel
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import {
  MoreVertical,
  Search,
  ChevronDown,
  Edit,
  Trash,
  Plus,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import ChannelDialog from "./ChannelDialog"; // Renommer le fichier en ChannelDialog
import { ChannelType } from "../model";

export default function ChannelList() {
  const { filteredChannels, loading, error, search, setSearch } =
    useChannelList(); // Modifier en ChannelList
  const {
    openSuccessDialog,
    setOpenSuccessDialog,
    confirmDeleteChannel,
    deleteChannel,
    openDeleteDialog,
    setOpenDeleteDialog,
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate,
  } = useChannelActions(); // Modifier en ChannelActions

  const [visibleColumns, setVisibleColumns] = useState({
    Name: true,
    CreatedAt: true,
    UpdatedAt: true,
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<{
    id: number;
    name: string;
  } | null>(null);

  const openCreateDialog = () => {
    setSelectedChannel(null);
    setOpenDialog(true);
  };

  const openEditDialog = (channel: ChannelType) => {
    setSelectedChannel(channel);
    setOpenDialog(true);
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Channels</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search channel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
        {canCreate && (
          <Button
            onClick={openCreateDialog}
            variant="outline"
            className="ml-auto bg-black text-white hover:bg-gray-200 border border-gray-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Channel
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-4">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {Object.keys(visibleColumns).map((key) => {
              const typedKey = key as keyof typeof visibleColumns;
              return (
                <DropdownMenuCheckboxItem
                  key={key}
                  checked={visibleColumns[typedKey]}
                  onCheckedChange={() =>
                    setVisibleColumns((prev) => ({
                      ...prev,
                      [typedKey]: !prev[typedKey],
                    }))
                  }
                >
                  {key}
                </DropdownMenuCheckboxItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {loading && <p className="text-gray-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && filteredChannels.length > 0 ? (
        <div className="overflow-x-auto rounded-md border w-full">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.Name && <TableHead>Name</TableHead>}
                {visibleColumns.CreatedAt && <TableHead>Created At</TableHead>}
                {visibleColumns.UpdatedAt && <TableHead>Updated At</TableHead>}
                {showActionsColumn && (
                  <TableHead className="text-right">Actions</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredChannels.map((channel) => (
                <TableRow key={channel.id}>
                  {visibleColumns.Name && <TableCell>{channel.name}</TableCell>}
                  {visibleColumns.CreatedAt && (
                    <TableCell>{channel.created_at}</TableCell>
                  )}
                  {visibleColumns.UpdatedAt && (
                    <TableCell>{channel.updated_at}</TableCell>
                  )}
                  {showActionsColumn && (
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {canEdit && (
                            <DropdownMenuItem
                              onClick={() => openEditDialog(channel)}
                              className="text-blue-500"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() =>
                                confirmDeleteChannel(channel.id as number)
                              } // Modifier en confirmDeleteChannel
                              className="text-red-500"
                            >
                              <Trash className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        !loading &&
        !error && (
          <p className="text-gray-500 text-center">No channels found.</p>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this channel?
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={deleteChannel} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The channel has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ChannelDialog // Changer ici en ChannelDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        channel={selectedChannel} // Modifier en channel
        onSuccess={() => setOpenDialog(false)}
      />
    </div>
  );
}
