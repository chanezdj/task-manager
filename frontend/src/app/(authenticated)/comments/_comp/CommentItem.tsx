/*"use client";

import { deleteCommentAction } from "../view-model";

export default function CommentItem({ comment, activityId }) {
  const handleDelete = async () => {
    if (confirm("Voulez-vous vraiment supprimer ce commentaire ?")) {
      await deleteCommentAction(comment.id);
      window.location.reload(); // Recharge la page pour afficher les changements
    }
  };

  return (
    <div className="border p-3 rounded-lg shadow">
      <p className="font-bold">{comment.user?.name || "Utilisateur inconnu"}</p>
      <p>{comment.content}</p>
      <div className="flex gap-2 mt-2">
        <button className="text-blue-500 hover:underline">Modifier</button>
        <button className="text-red-500 hover:underline" onClick={handleDelete}>
          Supprimer
        </button>
      </div>
    </div>
  );
}*/
