<?php 
use App\Http\Controllers\CommentController;
use Illuminate\Support\Facades\Route;

Route::get('/comments/{id}', [CommentController::class, 'index']);

Route::post('/comments', [CommentController::class, 'store']); // 🔹 Ajouter un commentaire
// Route::put('/comments/{id}', [CommentController::class, 'update']); // 🔹 Mettre à jour un commentaire
Route::delete('/comments/{id}', [CommentController::class, 'destroy']); // 🔹 Supprimer un commentaire
