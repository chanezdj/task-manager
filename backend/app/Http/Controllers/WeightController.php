<?php

namespace App\Http\Controllers;

use App\Models\Weight;
use Illuminate\Http\Request;

class WeightController extends Controller
{
 // Afficher tous les poids
 public function index()
 {
     $weights = Weight::all();
     return response()->json($weights);
 }

 // Créer un poids
 public function store(Request $request)
 {
     $request->validate([
         'name' => 'required|string',
         'color' => 'required|string',
         'from' => 'required|integer',
         'to' => 'required|integer',
     ]);

     $weight = Weight::create($request->all());

     return response()->json($weight, 201);
 }

 // Afficher un poids spécifique
 public function show($id)
 {
     $weight = Weight::findOrFail($id);
     return response()->json($weight);
 }

 // Mettre à jour un poids
 public function update(Request $request, $id)
 {
     $request->validate([
         'name' => 'required|string',
         'color' => 'required|string',
         'from' => 'required|integer',
         'to' => 'required|integer',
     ]);

     $weight = Weight::findOrFail($id);
     $weight->update($request->all());

     return response()->json($weight);
 }

 // Supprimer un poids
 public function destroy($id)
 {
     $weight = Weight::findOrFail($id);
     $weight->delete();

     return response()->json(null, 204);
 }
    
    
}
