<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:api')->group(function () {
    // Lister les utilisateurs (permissions gérées dans le contrôleur)
    Route::get('/users', [UserController::class, 'index']);
    

    Route::get('/user/notifications', [UserController::class, 'getUserNotifications']);

    Route::post('/notifications/seen/{id}', [UserController::class, 'markAsRead']);
    // Voir un utilisateur
    Route::get('/users/{id}', [UserController::class, 'show']);

    // Modifier un utilisateur
    Route::put('/users/{id}', [UserController::class, 'update']);

    // Supprimer un utilisateur
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
});
