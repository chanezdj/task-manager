<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;



Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:api');
//Route::get('/me', [AuthController::class, 'me'])->middleware('auth:api');


require_once base_path('routes/auth_api.php');




