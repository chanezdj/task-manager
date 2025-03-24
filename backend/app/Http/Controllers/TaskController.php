<?php

namespace App\Http\Controllers;

use App\Http\Requests\TaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;


class TaskController extends Controller
{
    /**
     * Récupère toutes les tâches avec leurs relations.
     */
  

    public function index(Request $request)
    {
        Log::info('🛠 Requête reçue : ', $request->all());

        $query = Task::with(['user', 'status', 'priority', 'activity', 'channels', 'users', 'statuses', 'priorities']);
       

        if ($request->filled('activity_id')) {
           // Log::info('📌 Filtrage appliqué sur activity_id', ['activity_id' => $request->input('activity_id')]);
            $query->where('activity_id', $request->input('activity_id'));
        }
        

        if ($request->filled('activity_title')) {
        // Log::info('📌 Filtrage par activity_title', ['activity_title' => $request->activity_title]);
            $query->whereHas('activity', function ($q) use ($request) {
                $q->where('title', 'like', '%' . $request->activity_title . '%');
            });
        }
        if ($request->filled('status')) {
            //Log::info('📌 Filtrage par status', ['status' => $request->status]);
            $query->whereHas('status', function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->status . '%');
            });
        }
        if ($request->filled('priority')) {
            //Log::info('📌 Filtrage par activity_title', ['activity_title' => $request->priority]);
            $query->whereHas('priority', function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->priority . '%');
            });
        }

        if ($request->filled('type_activity')) {
        // Log::info('📌 Filtrage par type_activity', ['type_activity' => $request->type_activity]);
            $query->whereHas('activity', function ($q) use ($request) {
                $q->whereHas('typeActivity', function ($q2) use ($request) {
                    $q2->where('name', 'like', '%' . $request->type_activity . '%');
                });
            });
        }

        if ($request->filled('user_name')) {
        //  Log::info('📌 Filtrage par user_name', ['user_name' => $request->user_name]);
            $query->whereHas('user', function ($q) use ($request) {
                $q->where('lastname', 'like', '%' . $request->user_name . '%');
            });
        }

        $tasks = $query->simplePaginate(10);

        //Log::info('✅ Nombre de tâches retournées', ['count' => $tasks->count()]);

        return TaskResource::collection($tasks);
    }


    /**
     * Crée une nouvelle tâche.
     */
    public function store(TaskRequest $request)
    {
        $user = Auth::user();

        if (!$user->hasPermission('create-task') && !($user->hasPermission('create-my-task') && $request->user_id == $user->id)) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        return DB::transaction(function () use ($request) {
            $task = Task::create($request->validated());

            // Historique des utilisateurs
            $task->users()->attach($request->user_id, ['changed_at' => now()]);

            // Historique des statuts
            $task->statuses()->attach($request->status_id, ['changed_at' => now()]);

            // Historique des priorités
            $task->priorities()->attach($request->priority_id, ['changed_at' => now()]);

            // Ajout des channels
            if ($request->has('channels')) {
                $task->channels()->sync($request->channels);
            }

            return response()->json(new TaskResource($task), 201);
        });
    }

    /**
     * Affiche une tâche spécifique avec ses relations.
     */
    public function show(Task $task)
    {
      
        $task->load(['user', 'status', 'priority', 'activity', 'channels', 'users', 'statuses', 'priorities']);

        return new TaskResource($task);
    }

    /**
     * Met à jour une tâche existante.
     */
    public function update(TaskRequest $request, Task $task)
{
    try {
        $user = Auth::user();
        
        if (!$user->hasPermission('edit-task') && !($user->hasPermission('edit-my-task') && $task->user_id == $user->id)) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        DB::beginTransaction();

        // Ajouter un nouvel historique à chaque modification (même si doublon)
        if ($task->user_id !== $request->user_id) {
            $task->users()->attach($request->user_id, ['changed_at' => now()]);
        }

        if ($task->status_id !== $request->status_id) {
            $task->statuses()->attach($request->status_id, ['changed_at' => now()]);
        }

        if ($task->priority_id !== $request->priority_id) {
            $task->priorities()->attach($request->priority_id, ['changed_at' => now()]);
        }

        // Mise à jour de la tâche
        $task->update($request->validated());

        // Mise à jour des channels
        if ($request->has('channels')) {
            $task->channels()->sync($request->channels);
        }

        DB::commit();
        return response()->json(new TaskResource($task));
    } catch (\Throwable $e) {
        DB::rollBack();
        return response()->json(['error' => 'Unexpected error', 'message' => $e->getMessage()], 500);
    }
}

    


    /**
     * Supprime une tâche.
     */
    public function destroy(Task $task)
{
    try {
        $user = Auth::user();
        
        if (!$user->hasPermission('edit-task') && !($user->hasPermission('edit-my-task') && $task->user_id == $user->id)) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        DB::transaction(function () use ($task) {
            // Suppression en cascade (si configurée dans la migration)
            $task->delete(); // Utiliser forceDelete() si besoin
        });

        return response()->json(['message' => 'Task deleted successfully']);
    } catch (\Exception $e) {
        return response()->json(['error' => 'Task deletion failed', 'message' => $e->getMessage()], 500);
    }
}

}