<?php

use App\Http\Controllers\RoleController;
use App\Http\Controllers\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;




Route::get('/roles', [RoleController::class, 'index']); 
Route::post('/roles', [RoleController::class, 'store']); 
Route::get('/roles/{id}', [RoleController::class, 'show']); 
Route::put('/roles/{id}', [RoleController::class, 'update']); 
Route::delete('/roles/{id}', [RoleController::class, 'destroy']);
Route::get('/permissions', [RoleController::class, 'permissions']); 







