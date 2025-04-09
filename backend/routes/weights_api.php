<?php 

use App\Http\Controllers\WeightController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:api')->group(function () {
    Route::get('/weights', [WeightController::class, 'index']);
    Route::get('/weights/{id}', [WeightController::class, 'show']);
    Route::post('/weights', [WeightController::class, 'store']);//->middleware('permission:create-weights');
    Route::put('/weights/{id}', [WeightController::class, 'update']);//->middleware('permission:edit-weights');
    Route::delete('/weights/{id}', [WeightController::class, 'destroy']);//->middleware('permission:delete-weights');
});
