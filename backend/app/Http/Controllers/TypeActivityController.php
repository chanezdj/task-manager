<?php

namespace App\Http\Controllers;

use App\Http\Requests\TypeActivityRequest;
use App\Models\TypeActivity;
use Illuminate\Http\Request;
use App\Http\Resources\TypeActivityResource;
use Illuminate\Support\Facades\Log;

class TypeActivityController extends Controller
{
    /**
     * Afficher tous les types d'activités.
     */
    public function index()
    {
        return TypeActivityResource::collection(TypeActivity::all()->paginate(5));
    }

    /**
     * Ajouter un nouveau type d'activité.
     */
    public function store(TypeActivityRequest $request)
    {
        $validatedData = $request->validated();

        $typeActivity = TypeActivity::create($validatedData);

        if (!$typeActivity) {
            return response()->json(["error" => "Erreur lors de la création du type d'activité."], 500);
        }

        return new TypeActivityResource($typeActivity);
    }

    /**
     * Modifier un type d'activité.
     */
    public function update(TypeActivityRequest $request, $id)
    {
       

        $typeActivity = TypeActivity::find($id);
    
        if (!$typeActivity) {
            return response()->json(["error" => "TypeActivity introuvable."], 404);
        }

        $typeActivity->update($request->validated());

        return new TypeActivityResource($typeActivity->fresh());
    }
    
    /**
     * Afficher un type d'activité spécifique.
     */
    public function show(TypeActivity $typeActivity)
    {
        return new TypeActivityResource($typeActivity);
    }

    /**
     * Supprimer un type d'activité (suppression logique).
     */
    public function destroy($id)
    {
        if (!$id) {
            return response()->json(["error" => "TypeActivity introuvable."], 404);
        }
        $typeActivity= TypeActivity::findOrFail($id);
        $typeActivity->delete(); // Suppression logique (soft delete)

        return response()->json(['message' => 'Type d\'activité supprimé avec succès']);
    }
}
