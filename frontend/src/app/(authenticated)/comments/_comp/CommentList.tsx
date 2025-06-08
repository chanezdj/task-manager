"use client";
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
type CommentListProps = {
  activityId: number | string;
};
export default function CommentList({ activityId }: CommentListProps) {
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
    //handleDeleteComment,
    openSuccessDialog,
    confirmDelete,
    setShowDialog,
    setCommentToDelete,
    showDialog,
    setOpenSuccessDialog,
    canCreate,
    canDelete,
  } = useComments(activityId as string);

  const commentsEndRef = useRef<HTMLDivElement>(null); // Add proper type annotation

  useEffect(() => {
    if (commentsEndRef.current) {
      commentsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [comments]);

  return (
    <div className="mt-0 ml-0 mr-0 p-6 bg-white dark:bg-gray-900 shadow-md rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col h-[600px]">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center uppercase tracking-wide">
        {comments.length > 0 ? comments[0].activity.title : "Activity"}{" "}
        Repository
      </h2>
      {loadingp ? (
        <Spinner />
      ) : (
        <>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {loading && (
              <p className="text-gray-500 dark:text-gray-400">
                Loading comments...
              </p>
            )}
            {!loading && !error && comments.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400">
                No comments for this activity.
              </p>
            )}

            {!loading &&
              !error &&
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start gap-4 border-b border-gray-200 dark:border-gray-700 pb-4"
                >
                  <Avatar className="bg-blue-200 dark:bg-blue-600 text-black-500 w-10 h-10">
                    <AvatarFallback>
                      {comment.user?.firstname?.[0]}
                      {comment.user?.lastname?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 dark:text-gray-300 mb-1">
                      {comment.user?.firstname} {comment.user?.lastname}
                    </p>
                    <p className="text-sm md:text-base bg-gray-100 dark:bg-gray-800 p-2 rounded-lg inline-block max-w-[80%] text-gray-900 dark:text-white">
                      {comment.content}
                    </p>

                    {comment.files && comment.files?.length > 0 && (
                      <div className="mt-2">
                        <ul className="mt-1 space-y-1">
                          {comment.files.map((file) => (
                            <li
                              key={file.id}
                              className="flex items-center gap-2"
                            >
                              <FileText className="w-5 h-5 text-red-500" />
                              <a
                                href={file.file_path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-700 dark:text-gray-300 hover:underline bg-gray-100 dark:bg-gray-800 p-2 rounded-md"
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
                    {canDelete && user && comment.user?.id === user.id && (
                      <Button
                        variant="ghost"
                        className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-500 p-1"
                        onClick={() => {
                          setCommentToDelete(comment.id);
                          setShowDialog(true);
                        }}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    )}
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {comment.created_at}
                    </p>
                  </div>
                </div>
              ))}

            <div ref={commentsEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCreateComment();
            }}
            className="mt-2 border-t border-gray-200 dark:border-gray-700 pt-2 flex items-center gap-3"
          >
            {error && (
              <p className="text-red-500 dark:text-red-400 font-semibold">
                {error}
              </p>
            )}
            {canCreate && (
              <>
                <label className="cursor-pointer">
                  <Paperclip className="w-6 h-6 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors" />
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
                  className="flex-grow bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600"
                  disabled={isSubmitting}
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gray-500 dark:bg-gray-700 hover:bg-red-500 dark:hover:bg-red-600 text-white"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </>
            )}
          </form>

          <Dialog open={showDialog} onOpenChange={setShowDialog}>
            <DialogContent className="dark:bg-gray-900 dark:text-white">
              <DialogHeader>
                <DialogTitle>Are you sure you want to delete?</DialogTitle>
              </DialogHeader>
              <DialogFooter>
                <Button
                  variant="outline"
                  className="dark:border-gray-600 dark:text-white"
                  onClick={() => setShowDialog(false)}
                >
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDelete}>
                  Delete
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
            <DialogContent className="dark:bg-gray-900 dark:text-white">
              <DialogTitle>Success</DialogTitle>
              <DialogDescription>
                Your comment and its files have been successfully deleted.
              </DialogDescription>
              <DialogFooter>
                <Button
                  className="dark:border-gray-600 dark:text-white"
                  onClick={() => setOpenSuccessDialog(false)}
                >
                  OK
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}
