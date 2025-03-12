<?php

namespace App\Http\Controllers;

use App\Http\Requests\CommentRequest;
use App\Http\Resources\CommentResource;
use App\Models\Comment;
use App\Models\File;

use Illuminate\Support\Facades\Storage;

class CommentController extends Controller
{
    /**
     * Afficher tous les commentaires avec leurs fichiers.
     */
    public function index($id)
    {
        return CommentResource::collection(Comment::with(['user', 'activity', 'files'])->where('activity_id', $id)->get());
    }

    /**
     * Ajouter un commentaire avec des fichiers joints.
     */
    public function store(CommentRequest $request)
    {
        // Création du commentaire
        $comment = Comment::create($request->only(['content', 'user_id', 'activity_id']));

        // Gérer les fichiers joints (s'ils existent)
        if ($request->hasFile('files')) {
            foreach ($request->file('files') as $file) {
                $path = $file->store('files', 'public'); // Stocker dans `storage/app/public/files`
                File::create([
                    'comment_id' => $comment->id,
                    'file_name' => $file->getClientOriginalName(),
                    'file_type' => $file->getClientMimeType(),
                    'file_path' => $path,
                ]);
            }
        }

        return new CommentResource($comment);
    }

    /**
     * Mettre à jour un commentaire.
     */
    // public function update(CommentRequest $request, $id)
    // {
    //     $comment = Comment::findOrFail($id);
    //     $comment->update(['content' => $request->content]);

    //     return new CommentResource($comment);
    // }

    /**
     * Supprimer un commentaire avec ses fichiers.
     */
    public function destroy($id)
    {
        $comment = Comment::findOrFail($id);

        // Supprimer les fichiers associés
        foreach ($comment->files as $file) {
            Storage::delete('public/' . $file->file_path);
            $file->delete();
        }

        // Supprimer le commentaire
        $comment->delete();

        return response()->json(['message' => 'Commentaire supprimé avec succès'], 200);
    }
}
