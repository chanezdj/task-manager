<?php 
use App\Http\Controllers\ActivityController;
use Illuminate\Support\Facades\Route;


Route::middleware('auth:api')->group(function () {
    Route::get('/activities', [ActivityController::class, 'index']);
    Route::post('/activities', [ActivityController::class, 'store'])->middleware('permission:create-activity|create-my-activity');
    Route::get('/activities/{id}', [ActivityController::class, 'show']);
    Route::put('/activities/{id}', [ActivityController::class, 'update'])->middleware('permission:edit-activity|edit-my-activity');
    Route::delete('/activities/{id}', [ActivityController::class, 'destroy'])->middleware('permission:delete-activity|delete-my-activity');
});
