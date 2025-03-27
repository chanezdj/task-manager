<?php

namespace App\Http\Controllers;

use App\Http\Requests\TaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use App\Models\User;
use App\Notifications\GenericNotification;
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
       // Log::info('🛠 Requête reçue : ', $request->all());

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

        return DB::transaction(function () use ($request,$user) {
            $task = Task::create($request->validated());

            // Historique des utilisateurs
            $task->users()->attach($request->user_id, ['created_at' => now()]);

            // Historique des statuts
            $task->statuses()->attach($request->status_id, ['created_at' => now()]);

            // Historique des priorités
            $task->priorities()->attach($request->priority_id, ['created_at' => now()]);

            // Ajout des channels
            if ($request->has('channels')) {
                $task->channels()->sync($request->channels);
            }
           // **📢 Send notification if the creator is different from the assigned user**
        if ($user->id !== $request->user_id) {
            $assignedUser = User::find($request->user_id); // Retrieve assigned user
            if ($assignedUser) {
                $assignedUser->notify(new GenericNotification([
                    'title' => 'New Task Assigned',
                    'recipient_name' => $assignedUser->firstname ?? 'User',
                    'task_title' => $task->title, // ✅ Added task title
                    'activity_title' => $task->activity->title ?? 'N/A', // ✅ Check if activity exists
                    'start_date' => $task->start_date ?? 'Not specified',
                    'deadline' => $task->deadline ?? 'Not specified', // ✅ Added due date
                    'url' => "http://localhost:3000/myactivities/{$task->activity->id}/Activitytasks/show/{$task->id}",
                    'subject' => 'New Task: ' . $task->title,
                    'message' => "Dear {$assignedUser->firstname},\n\n"
                    . "A new **task** has been assigned to you.\n\n"
                    . "**Task Title:** {$task->title}\n"
                    . "**Related Activity:** {$task->activity->title} Type : **{$task->activity->typeActivity->name}**\n"
    
                    . "**Start Date:** " . ($task->start_date ?? 'Not specified') . "\n\n"
                    . "**Deadline:** " . ($task->deadline ?? 'Not specified') . "\n\n"
                    . "Please review the details and complete the task within the deadline.\n\n"
                    . "For more details, click the button below.",

                ]));
            }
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
        $oldUser = $task->user_id ? User::find($task->user_id) : null;
        $newUser = User::find($request->user_id);


        // Ajouter un nouvel historique à chaque modification (même si doublon)
        if ($task->user_id !== $request->user_id) {
            $task->users()->attach($request->user_id, ['created_at' => now()]);
        }

        if ($task->status_id !== $request->status_id) {
            $task->statuses()->attach($request->status_id, ['created_at' => now()]);
        }

        if ($task->priority_id !== $request->priority_id) {
            $task->priorities()->attach($request->priority_id, ['created_at' => now()]);
        }

        // Mise à jour de la tâche
        $task->update($request->validated());

        // Mise à jour des channels
        if ($request->has('channels')) {
            $task->channels()->sync($request->channels);
        }

        DB::commit();
    
        Log::info('Old and New User:', [
            'oldUser' => $oldUser->id,
            'newUser' => $newUser->id
            
        ]);
        

        if ($oldUser && $oldUser->id !== $newUser->id) {
            Log::info("📢 Notification envoyée à l'ancien utilisateur: {$oldUser->email}");
            $oldUser->notify(new GenericNotification([
                'title' => 'Task Reassigned',
                'recipient_name' => $oldUser->firstname,
                'task_title' => $task->title,
                'activity_title' => $task->activity->title ?? 'N/A',
                'task_reassigned' => true,
                'is_old_user' => true,
                'is_new_user' => false,
                'activity_type' => $task->activity->typeActivity->name ?? 'N/A',
                'message' => "Dear {$oldUser->firstname},\n\n"
                    . "The task **{$task->title}**  linked to Acitivty **{$task->activity->title}** Type**{$task->activity->typeActivity->name}** is no longer assigned to you. It has been reassigned to another user.\n\n"
                    . "For any questions, please contact your manager.",
                    'url' => "http://localhost:3000/myactivities/{$task->activity->id}/Activitytasks/show/{$task->id}",
                'subject' => 'Task Reassignment Notice',
            ]));
        }
        Log::info("📢 Notification a  envoe à le nouveau  utilisateur: {$newUser->id}");
        // 🔔 Notification pour le new utilisateur
        if ($newUser && $oldUser?->id !== $newUser->id) {
            Log::info("📢 Notification envoyée à le nouveau  utilisateur: {$newUser->email}");
            $newUser->notify(new GenericNotification([
                'title' => 'New Task Assigned',
                'recipient_name' => $newUser->firstname,
                'task_title' => $task->title,
                'task_reassigned' => true,
                'is_new_user' => true,
                'is_old_user'=>false,
                'activity_title' => $task->activity->title ?? 'N/A',
                'activity_type' => $task->activity->typeActivity->name ?? 'N/A',
                'message' => "Dear {$newUser->firstname},\n\n"
                    . "A task has been assigned to you.\n\n"
                    . "**Task Title:** {$task->title} \n"
                    . "**Activity Title:** {$task->activity->title} Type : **{$task->activity->typeActivity->name}**\n"
                    . "**Start Date:** " . ($task->start_date ?? 'Not specified') . "\n\n"
                    . "**Deadline:** " . ($task->deadline ?? 'Not specified') . "\n\n"
                    . "Please review the details and complete the task within the deadline.\n\n"
                    . "For more details, click the button below.",
                    'url' => "http://localhost:3000/myactivities/{$task->activity->id}/Activitytasks/show/{$task->id}",
                'subject' => 'New Task Assignment',
            ]));}
        return response()->json(new TaskResource($task));
    } catch (\Throwable $e) {
        DB::rollBack();
        Log::error("❌ Erreur lors de la mise à jour : " . $e->getMessage());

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