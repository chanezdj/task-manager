<?php
use App\Http\Controllers\TaskController;
use App\Http\Controllers\ChannelController;
use App\Http\Controllers\PriorityController;
use App\Http\Controllers\StatusController;
use Illuminate\Support\Facades\Route;

// Routes pour les tâches (Tasks)
Route::get('/tasks', [TaskController::class, 'index']); // Lister toutes les tâches
Route::post('/tasks', [TaskController::class, 'store']); // Créer une tâche
Route::get('/tasks/{task}', [TaskController::class, 'show']); // Afficher une tâche spécifique
Route::put('/tasks/{task}', [TaskController::class, 'update']); // Mettre à jour une tâche
Route::delete('/tasks/{task}', [TaskController::class, 'destroy']); // Supprimer une tâche

// Routes pour les channels
Route::get('/channels', [ChannelController::class, 'index']); // Lister tous les channels
Route::post('/channels', [ChannelController::class, 'store']); // Créer un channel
Route::get('/channels/{channel}', [ChannelController::class, 'show']); // Afficher un channel spécifique
Route::put('/channels/{channel}', [ChannelController::class, 'update']); // Mettre à jour un channel
Route::delete('/channels/{channel}', [ChannelController::class, 'destroy']); // Supprimer un channel

// Routes pour les priorités (Priorities)
Route::get('/priorities', [PriorityController::class, 'index']); // Lister toutes les priorités
Route::post('/priorities', [PriorityController::class, 'store']); // Créer une priorité
Route::get('/priorities/{priority}', [PriorityController::class, 'show']); // Afficher une priorité spécifique
Route::put('/priorities/{priority}', [PriorityController::class, 'update']); // Mettre à jour une priorité
Route::delete('/priorities/{priority}', [PriorityController::class, 'destroy']); // Supprimer une priorité

// Routes pour les statuts (Statuses)
Route::get('/statuses', [StatusController::class, 'index']); // Lister tous les statuts
Route::post('/statuses', [StatusController::class, 'store']); // Créer un statut
Route::get('/statuses/{status}', [StatusController::class, 'show']); // Afficher un statut spécifique
Route::put('/statuses/{status}', [StatusController::class, 'update']); // Mettre à jour un statut
Route::delete('/statuses/{status}', [StatusController::class, 'destroy']); // Supprimer un statut
