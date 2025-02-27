<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:api');
Route::get('/users', [UserController::class, 'index']); // Lister les utilisateurs
Route::put('/users/{id}', [UserController::class, 'update']); // Modifier un utilisateur
Route::delete('/users/{id}', [UserController::class, 'destroy']); // Supprimer un utilisateur
Route::get('/users/{id}', [UserController::class, 'show']);

//Route::get('/me', [AuthController::class, 'me'])->middleware('auth:api');







