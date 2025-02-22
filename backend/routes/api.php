<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


use App\Http\Controllers\RoleController;


Route::middleware(['auth:api', 'role:developer'])->group(function () {
    Route::post('/roles', [RoleController::class, 'store']);
    Route::post('/roles/{role}/permissions', [RoleController::class, 'assignPermission']);
    Route::post('/users/{user}/roles', [RoleController::class, 'assignRole']);
});
//Route::post('/roles/{role}/permissions', [RoleController::class, 'assignPermission'])->middleware(['auth:api','role:developer']);


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:api');
//Route::get('/me', [AuthController::class, 'me'])->middleware('auth:api');


require_once base_path('routes/auth_api.php');




