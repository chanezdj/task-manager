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
    // Log des données reçues du frontend
   // Log::info('🔍 Requête reçue pour lister les tâches', $request->all());

   $query = Task::with(['user', 'status', 'priority', 'activity', 'channels', 'users', 'statuses', 'priorities']);

    if ($request->has('ActivityId')) {
        $query->where('activity_id', $request->ActivityId);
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

    $tasks = $query->get();

    //Log::info('✅ Nombre de tâches retournées', ['count' => $tasks->count()]);

    return TaskResource::collection($tasks);
}


    /**
     * Crée une nouvelle tâche.
     */
    public function store(TaskRequest $request)
    {
       
     
        try {
            $user = Auth::user();
            
            $hascreateTaskPermission = $user->hasPermission('create-task');
            $hascreateMyTaskPermission = $user->hasPermission('create-my-task') && $request->user_id == $user->id;
    
            // Vérification des permissions
            if (!$hascreateTaskPermission && !$hascreateMyTaskPermission) {
                return response()->json([
                    'error' => 'Unauthorized',
                    'hascreateTaskPermission' => $hascreateTaskPermission,
                    'hascreateMyTaskPermission' => $hascreateMyTaskPermission
                ], 403);
            }
            $task = Task::create($request->validated());
            DB::beginTransaction();
            // Ajout dans les tables pivots
            DB::table('task_user')->insert(['task_id' => $task->id, 'user_id' => $request->user_id,'created_at' => now(),
            'updated_at' => now()]);
            DB::table('task_status')->insert(['task_id' => $task->id, 'status_id' => $request->status_id,'created_at' => now(),
            'updated_at' => now()]);
            DB::table('task_priority')->insert(['task_id' => $task->id, 'priority_id' => $request->priority_id,'created_at' => now(),
            'updated_at' => now()]);

            // Ajout des channels si présents
            if ($request->has('channels')) {
                $task->channels()->sync($request->channels);
            }

            DB::commit();
            return response()->json($task, 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Task creation failed', 'message' => $e->getMessage()], 500);
        }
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
            
            $hasEditTaskPermission = $user->hasPermission('edit-task');
            $hasEditMyTaskPermission = $user->hasPermission('edit-my-task') && $task->user_id == $user->id;
    
            // Vérification des permissions
            if (!$hasEditTaskPermission && !$hasEditMyTaskPermission) {
                return response()->json([
                    'error' => 'Unauthorized',
                    'hasEditTaskPermission' => $hasEditTaskPermission,
                    'hasEditMyTaskPermission' => $hasEditMyTaskPermission
                ], 403);
            }
    
            DB::beginTransaction();
            try {
                $updates = [];
    
                // Mise à jour des relations pivots si nécessaire
                if ($task->user_id !== $request->user_id) {
                    $updates['user_id'] = $request->user_id;
                    DB::table('task_user')->insert([
                        'task_id' => $task->id,
                        'user_id' => $request->user_id,
                        'created_at' => now(),
                        'updated_at' => now()
                    ]);
                }
    
                if ($task->status_id !== $request->status_id) {
                    $updates['status_id'] = $request->status_id;
                    DB::table('task_status')->insert([
                        'task_id' => $task->id,
                        'status_id' => $request->status_id,
                        'created_at' => now(),
                        'updated_at' => now()
                    ]);
                }
    
                if ($task->priority_id !== $request->priority_id) {
                    $updates['priority_id'] = $request->priority_id;
                    DB::table('task_priority')->insert([
                        'task_id' => $task->id,
                        'priority_id' => $request->priority_id,
                        'created_at' => now(),
                        'updated_at' => now()
                    ]);
                }
    
                // Mise à jour de la tâche
                $task->update(array_merge($request->validated(), $updates));
    
                // Mise à jour des channels
                if ($request->has('channels')) {
                    $task->channels()->sync($request->channels);
                }
    
                DB::commit();
                return response()->json($task);
            } catch (ModelNotFoundException $e) {
                DB::rollBack();
                return response()->json(['error' => 'Task not found'], 404);
            } catch (\Exception $e) {
                DB::rollBack();
                return response()->json(['error' => 'Task update failed', 'message' => $e->getMessage()], 500);
            }
        } catch (\Throwable $e) {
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
            
            $hasdeleteTaskPermission = $user->hasPermission('delete-task');
            $hasdeleteMyTaskPermission = $user->hasPermission('delete-my-task') && $task->user_id == $user->id;
    
            // Vérification des permissions
            if (!$hasdeleteTaskPermission && !$hasdeleteMyTaskPermission) {
                return response()->json([
                    'error' => 'Unauthorized',
                    'hasdeleteTaskPermission' => $hasdeleteTaskPermission,
                    'hasdeleteMyTaskPermission' => $hasdeleteMyTaskPermission
                ], 403);
            }
            DB::beginTransaction();
            // Suppression des relations pivots
            $task->users()->detach();
            $task->statuses()->detach();
            $task->priorities()->detach();
            $task->channels()->detach();

            // Suppression de la tâche
            $task->delete();

            DB::commit();
            return response()->json(['message' => 'Task deleted successfully']);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Task deletion failed', 'message' => $e->getMessage()], 500);
        }
    }
}
