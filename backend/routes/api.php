<?php

use App\Http\Controllers\Api\AuthController;

use Illuminate\Support\Facades\Route;

// Authentification
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/refresh', [AuthController::class, 'refreshToken']);

Route::middleware('auth:api')->group(function () {
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});

require_once base_path('routes/services_api.php');
require_once base_path('routes/roles_api.php');
require_once base_path('routes/users_api.php');
require_once base_path('routes/typeActivities_api.php');
require_once base_path('routes/activities_api.php');
require_once base_path('routes/comments_api.php');
require_once base_path('routes/tasks_api.php');
require_once base_path('routes/weights_api.php');
require_once base_path('routes/dashboard_api.php');