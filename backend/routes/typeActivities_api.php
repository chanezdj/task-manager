<?php 
use App\Http\Controllers\TypeActivityController;
use Illuminate\Support\Facades\Route;


Route::middleware('auth:api')->group(function () {
    Route::get('/type-activities', [TypeActivityController::class, 'index']);
    Route::get('/type-activities/{id}', [TypeActivityController::class, 'show']);
    Route::post('/type-activities', [TypeActivityController::class, 'store'])->middleware('permission:create-type_activities');
    Route::put('/type-activities/{id}', [TypeActivityController::class, 'update'])->middleware('permission:edit-type_activities');
    Route::delete('/type-activities/{id}', [TypeActivityController::class, 'destroy'])->middleware('permission:delete-type_activities');
});
