<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// Toutes les routes sont protégées par auth:api
Route::middleware('auth:api')->group(function () {
    Route::get('/users', [UserController::class, 'index'])->middleware('permission:view-user');
    Route::get('/users/{id}', [UserController::class, 'show'])->middleware('permission:view-user');
    Route::post('/users', [UserController::class, 'store'])->middleware('permission:create-user');
    Route::put('/users/{id}', [UserController::class, 'update'])->middleware('permission:edit-user');
    Route::delete('/users/{id}', [UserController::class, 'destroy'])->middleware('permission:delete-user');
});














