import { useAuth } from "@/context/AuthContext";
import { formatDistanceToNow, parseISO } from "date-fns";
import { enUS } from "date-fns/locale";
import { useComments } from "../view-model";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { FileText, Trash2, Paperclip, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";

export default function CommentList({ activityId }) {
  const { user } = useAuth();
  const {
    comments,
    newComment,
    setNewComment,
    handleFileChange,
    loading,
    error,
    isSubmitting,
    handleCreateComment,
    handleDeleteComment,
    openSuccessDialog,
    confirmDelete,
    setShowDialog,
    setCommentToDelete,
    showDialog,
    setOpenSuccessDialog,
  } = useComments(activityId);

  /*const [commentToDelete, setCommentToDelete] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

  // Fonction de confirmation de suppression
 /* const confirmDelete = async () => {
    if (commentToDelete !== null) {
      await handleDeleteComment(commentToDelete);
      setShowDialog(false);
      setOpenSuccessDialog(true);
    }
  };*/

  // Fonction pour formater le temps
  const formatCommentTime = (createdAt) => {
    let timeAgo = "Invalid date";
    if (createdAt) {
      try {
        // Remplacez " Time " par "T" pour respecter le format ISO 8601
        const formattedDate = createdAt.replace(" Time ", "T");
        const date = parseISO(formattedDate);
        if (!isNaN(date.getTime())) {
          // Utilise formatDistanceToNow pour afficher l'intervalle, en incluant les secondes et les minutes
          const options = {
            addSuffix: true,
            locale: enUS,
            includeSeconds: true, // Ajouter les secondes
          };
          timeAgo = formatDistanceToNow(date, options);
        }
      } catch (error) {
        console.error("Date formatting error:", error);
      }
    }
    return timeAgo;
  };

  return (
    <div className="mt-4 p-4 border bg-gray-100 rounded shadow">
      <h2 className="text-xl font-semibold">Comments</h2>

      {/* Formulaire de création de commentaire */}
      {user && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCreateComment();
          }}
          className="mt-2 flex flex-col gap-2"
        >
          {error && <p className="text-red-500 font-semibold">{error}</p>}

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="border p-2 flex-grow rounded"
              disabled={isSubmitting}
            />

            <label className="cursor-pointer">
              <Paperclip className="w-5 h-5 text-gray-600 hover:text-gray-800" />
              <input type="file" onChange={handleFileChange} className="hidden" />
            </label>

            <Button type="submit" className="bg-black text-white px-2 py-1 rounded text-sm" disabled={isSubmitting}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </form>
      )}

      {/* Affichage des commentaires */}
      {loading && <p className="text-gray-500">Loading comments...</p>}
      {error && !user && <p className="text-red-500 font-semibold">{error}</p>}

      {!loading && !error && comments.length > 0 ? (
        [...comments].reverse().map((comment) => {
          const timeAgo = formatCommentTime(comment.created_at);

          return (
            <Card key={`comment-${comment.id}`} className="p-4 mt-2">
              <p className="font-bold text-gray-900">{comment.content}</p>
              <div className="flex items-center gap-3 mt-2">
                <Avatar className="bg-pink-200 text-pink-700">
                  <AvatarFallback>{user?.firstname?.[0]}{user?.lastname?.[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {user ? `${user.firstname} ${user.lastname}` : "Unknown user"}
                  </p>
                  <span className="text-xs text-gray-600">{timeAgo}</span>
                </div>
                {user && comment.user && user.id === comment.user.id && (
                  <Button
                    variant="ghost"
                    className="text-red-500 hover:text-red-700 p-1 ml-auto"
                    onClick={() => {
                      setCommentToDelete(comment.id);
                      setShowDialog(true);
                    }}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                )}
              </div>

              {/* Affichage des fichiers joints */}
              {comment.files && comment.files.length > 0 && (
                <div className="mt-2">
                  <h3 className="text-sm font-semibold">Attached files:</h3>
                  <ul className="list-disc pl-5">
                    {comment.files.map((file) => (
                      <li key={file.id} className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-600" />
                        <a href={file.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                          {file.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          );
        })
      ) : (
        !loading && !error && <p className="text-gray-500">No comments for this activity.</p>
      )}

      {/* Dialogues de confirmation */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure you want to delete?</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialogue de succès après suppression */}
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            Your comment and its files have been successfully deleted.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
