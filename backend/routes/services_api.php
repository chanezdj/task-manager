<?php

use App\Http\Controllers\ServiceController;
use Illuminate\Support\Facades\Route;

// Toutes les routes sont protégées par auth:api
Route::middleware('auth:api')->group(function () {
    Route::get('/services', [ServiceController::class, 'index'])->middleware('permission:view-service');
    Route::get('/services/{id}', [ServiceController::class, 'show'])->middleware('permission:view-service');
    Route::post('/services', [ServiceController::class, 'store'])->middleware('permission:create-service');
    Route::put('/services/{id}', [ServiceController::class, 'update'])->middleware('permission:edit-service');
    Route::delete('/services/{id}', [ServiceController::class, 'destroy'])->middleware('permission:delete-service');
});







