<?php 
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CommentController;

Route::middleware('auth:api')->group(function () {
    Route::get('/comments/{id}', [CommentController::class, 'index']);
    Route::post('/comments', [CommentController::class, 'store'])->middleware('permission:create-comment');
    // Route::put('/comments/{id}', [CommentController::class, 'update'])->middleware('permission:edit-comment'); // Décommente si besoin
    Route::delete('/comments/{id}', [CommentController::class, 'destroy'])->middleware('permission:delete-comment');
});
