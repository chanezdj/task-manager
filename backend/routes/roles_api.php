<?php

use App\Http\Controllers\RoleController;
use Illuminate\Support\Facades\Route;

// Toutes les routes sont protégées par auth:api
Route::middleware('auth:api')->group(function () {
    Route::get('/roles', [RoleController::class, 'index'])->middleware('permission:view-role');
    Route::get('/roles/{id}', [RoleController::class, 'show'])->middleware('permission:view-role');
    Route::post('/roles', [RoleController::class, 'store'])->middleware('permission:create-role');
    Route::put('/roles/{id}', [RoleController::class, 'update'])->middleware('permission:edit-role');
    Route::delete('/roles/{id}', [RoleController::class, 'destroy'])->middleware('permission:delete-role');

    // Gestion des permissions
    Route::get('/permissions', [RoleController::class, 'permissions'])->middleware('permission:view-role');
});







