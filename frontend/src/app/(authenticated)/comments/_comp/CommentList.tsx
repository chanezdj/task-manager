import { useAuth } from "@/context/AuthContext";
import { useComments } from "../view-model";
import { useEffect, useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FileText, Trash2, Paperclip, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/Spinner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function CommentList({ activityId }) {
  const { user, loadingp } = useAuth();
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

  const commentsEndRef = useRef(null);

  // 🟢 Scroll automatique vers le dernier commentaire après ajout
  useEffect(() => {
    if (commentsEndRef.current) {
      commentsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [comments]);

  return (
    <div className="mt-0 ml-0 mr-0 p-6 bg-white shadow-md rounded-xl border border-gray-200 flex flex-col h-[600px]">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center uppercase tracking-wide">
        {comments.length > 0 ? comments[0].activity.title : "Activity"}{" "}
        Repository
      </h2>
      {loadingp ? (
        <Spinner />
      ) : (
        <>
          {/* Liste des commentaires avec scroll */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {loading && <p className="text-gray-500">Loading comments...</p>}
            {!loading && !error && comments.length === 0 && (
              <p className="text-gray-500">No comments for this activity.</p>
            )}

            {!loading &&
              !error &&
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start gap-4 border-b pb-4"
                >
                  <Avatar className="bg-blue-200 text-black-500 w-10 h-10">
                    <AvatarFallback>
                      {comment.user?.firstname?.[0]}
                      {comment.user?.lastname?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 mb-1">
                      {comment.user?.firstname} {comment.user?.lastname}
                    </p>
                    <p className="text-sm md:text-base bg-gray-100 p-2 rounded-lg inline-block max-w-[80%] text-gray-900">
                      {comment.content}
                    </p>

                    {/* Affichage des fichiers joints */}
                    {comment.files?.length > 0 && (
                      <div className="mt-2">
                        <ul className="mt-1 space-y-1 ">
                          {comment.files.map((file) => (
                            <li
                              key={file.id}
                              className="flex items-center gap-2"
                            >
                              <FileText className="w-5 h-5 text-red-500  " />
                              <a
                                href={file.file_path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-700 hover:underline bg-gray-100 p-2 rounded-md"
                              >
                                {file.file_name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end">
                    {user && comment.user?.id === user.id && (
                      <Button
                        variant="ghost"
                        className="text-red-500 hover:text-red-700 p-1"
                        onClick={() => {
                          setCommentToDelete(comment.id);
                          setShowDialog(true);
                        }}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      {comment.created_at}
                    </p>
                  </div>
                </div>
              ))}

            {/* 🔽 Référence pour le scroll automatique */}
            <div ref={commentsEndRef} />
          </div>

          {/* Formulaire de création de commentaire en bas */}
          {user && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCreateComment();
              }}
              className="mt-2 border-t pt-2 flex items-center gap-3"
            >
              {error && <p className="text-red-500 font-semibold">{error}</p>}

              <label className="cursor-pointer">
                <Paperclip className="w-6 h-6 text-gray-600 hover:text-gray-800 transition-colors" />
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  multiple
                />
              </label>

              <Input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-grow"
                disabled={isSubmitting}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-gray-500 hover:bg-red-500 text-white"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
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
        </>
      )}
    </div>
  );
}
