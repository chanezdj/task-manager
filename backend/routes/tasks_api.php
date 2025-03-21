<?php
use App\Http\Controllers\TaskController;
use App\Http\Controllers\ChannelController;
use App\Http\Controllers\PriorityController;
use App\Http\Controllers\StatusController;
use Illuminate\Support\Facades\Route;





Route::middleware('auth:api')->group(function () {
    Route::get('/tasks', [TaskController::class, 'index']);
    Route::post('/tasks', [TaskController::class, 'store'])
        ->middleware('permission:create-task|permission:create-my-task');
    
    Route::get('/tasks/{task}', [TaskController::class, 'show']);
    
    Route::put('/tasks/{task}', [TaskController::class, 'update'])
        ->middleware('permission:edit-task|permission:edit-my-task');
    
    Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])
        ->middleware('permission:delete-task|permission:delete-my-task');
});


Route::middleware('auth:api')->group(function () {
    // Routes pour les channels
    Route::get('/channels', [ChannelController::class, 'index']);
    Route::post('/channels', [ChannelController::class, 'store'])->middleware('permission:create-channel');
    Route::get('/channels/{channel}', [ChannelController::class, 'show'])->middleware('permission:view-channel');
    Route::put('/channels/{channel}', [ChannelController::class, 'update'])->middleware('permission:edit-channel');
    Route::delete('/channels/{channel}', [ChannelController::class, 'destroy'])->middleware('permission:delete-channel');

    // Routes pour les priorités (Priorities)
    Route::get('/priorities', [PriorityController::class, 'index']);
    Route::post('/priorities', [PriorityController::class, 'store'])->middleware('permission:create-priority');
    Route::get('/priorities/{priority}', [PriorityController::class, 'show'])->middleware('permission:view-priority');
    Route::put('/priorities/{priority}', [PriorityController::class, 'update'])->middleware('permission:edit-priority');
    Route::delete('/priorities/{priority}', [PriorityController::class, 'destroy'])->middleware('permission:delete-priority');

    // Routes pour les statuts (Statuses)
    Route::get('/statuses', [StatusController::class, 'index']);
    Route::post('/statuses', [StatusController::class, 'store'])->middleware('permission:create-status');
    Route::get('/statuses/{status}', [StatusController::class, 'show'])->middleware('permission:view-status');
    Route::put('/statuses/{status}', [StatusController::class, 'update'])->middleware('permission:edit-status');
    Route::delete('/statuses/{status}', [StatusController::class, 'destroy'])->middleware('permission:delete-status');
});
