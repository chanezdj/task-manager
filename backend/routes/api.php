<?php

use App\Http\Controllers\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;





// Route::middleware(['auth:api', 'role:developer'])->group(function () {
//     Route::post('/roles', [RoleController::class, 'store']);
//     Route::post('/roles/{role}/permissions', [RoleController::class, 'assignPermission']);
//     Route::post('/users/{user}/roles', [RoleController::class, 'assignRole']);
// });
//Route::post('/roles/{role}/permissions', [RoleController::class, 'assignPermission'])->middleware(['auth:api','role:developer']);




Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:api');
//Route::get('/me', [AuthController::class, 'me'])->middleware('auth:api');
Route::get('/services', [ServiceController::class, 'index']);
Route::post('/services', [ServiceController::class, 'store']);
Route::get('/services/{id}', [ServiceController::class, 'show']);
Route::put('/services/{id}', [ServiceController::class, 'update']);
Route::delete('/services/{id}', [ServiceController::class, 'destroy']);



require_once base_path('routes/auth_api.php');
require_once base_path('routes/users_api.php');




