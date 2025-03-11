<?php 
use App\Http\Controllers\ActivityController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:api')->group(function () {
    Route::get('/activities', [ActivityController::class, 'index']); // Liste des activités
    Route::post('/activities', [ActivityController::class, 'store']); // Créer une activité
    Route::get('/activities/{id}', [ActivityController::class, 'show']); // Récupérer une activité par ID
    Route::put('/activities/{id}', [ActivityController::class, 'update']); // Mettre à jour une activité
    Route::delete('/activities/{id}', [ActivityController::class, 'destroy']); // Supprimer une activité
});
