<?php 
use App\Http\Controllers\TypeActivityController;
use Illuminate\Support\Facades\Route;

Route::get('/type-activities', [TypeActivityController::class, 'index']); // Liste tous les types d'activités
Route::post('/type-activities', [TypeActivityController::class, 'store']); // Crée un type d'activité
Route::get('/type-activities/{id}', [TypeActivityController::class, 'show']); // Affiche un type d'activité
Route::put('/type-activities/{id}', [TypeActivityController::class, 'update']); // Met à jour un type d'activité
Route::delete('/type-activities/{id}', [TypeActivityController::class, 'destroy']); // Supprime un type d'activité
