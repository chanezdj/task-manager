<?php

use App\Http\Controllers\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::middleware(['auth:api', 'role:developer'])->group(function () {
//     Route::post('/roles', [RoleController::class, 'store']);
//     Route::post('/roles/{role}/permissions', [RoleController::class, 'assignPermission']);
//     Route::post('/users/{user}/roles', [RoleController::class, 'assignRole']);
// });

require_once base_path('routes/auth_api.php');
require_once base_path('routes/users_api.php');
require_once base_path('routes/services_api.php');
require_once base_path('routes/roles_api.php');


