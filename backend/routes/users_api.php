<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;



Route::get('/users', [UserController::class, 'index']); // Lister les utilisateurs
Route::put('/users/{id}', [UserController::class, 'update']); // Modifier un utilisateur
Route::delete('/users/{id}', [UserController::class, 'destroy']); // Supprimer un utilisateur

Route::get('/users/{id}', [UserController::class, 'show']);



Route::get('/roles', [RoleController::class, 'index']); // Lister les rôles
Route::post('/roles', [RoleController::class, 'store']); // Créer un rôle
Route::get('/roles/{id}', [RoleController::class, 'show']); // Afficher un rôle
Route::put('/roles/{id}', [RoleController::class, 'update']); // Modifier un rôle
Route::delete('/roles/{id}', [RoleController::class, 'destroy']); // Supprimer un rôle
Route::get('/permissions', [RoleController::class, 'permissions']); 


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:api');
//Route::get('/me', [AuthController::class, 'me'])->middleware('auth:api');







