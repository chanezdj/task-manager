<?php

namespace App\Http\Controllers;

use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TaskController extends Controller
{
    /**
     * Récupère toutes les tâches avec leurs relations.
     */
    public function index()
    {
        $tasks = Task::with(['user', 'status', 'priority', 'activity', 'channels'])->get();
        return TaskResource::collection($tasks);;
    }

    /**
     * Crée une nouvelle tâche.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'due_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'deadline' => 'nullable|date',
            'status_id' => 'required|exists:statuses,id',
            'priority_id' => 'required|exists:priorities,id',
            'user_id' => 'required|exists:users,id',
            'activity_id' => 'required|exists:activities,id',
            'channels' => 'nullable|array',
            'channels.*' => 'exists:channels,id'
        ]);

        DB::beginTransaction();
        try {
            $task = Task::create($request->only([
                'title', 'description', 'start_date', 'due_date', 
                'end_date', 'deadline', 'status_id', 'priority_id', 'user_id', 'activity_id'
            ]));

            // Ajout dans les tables pivots
            DB::table('task_user')->insert(['task_id' => $task->id, 'user_id' => $request->user_id]);
            DB::table('task_status')->insert(['task_id' => $task->id, 'status_id' => $request->status_id]);
            DB::table('task_priority')->insert(['task_id' => $task->id, 'priority_id' => $request->priority_id]);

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
        $task->load(['user', 'status', 'priority', 'activity', 'channels']);

      return new TaskResource($task);
    }

    /**
     * Met à jour une tâche existante.
     */
    public function update(Request $request, Task $task)
    {
        $request->validate([
            'title' => 'required|string',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'due_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'deadline' => 'nullable|date',
            'status_id' => 'required|exists:statuses,id',
            'priority_id' => 'required|exists:priorities,id',
            'user_id' => 'required|exists:users,id',
            'channels' => 'nullable|array',
            'channels.*' => 'exists:channels,id'
        ]);

        DB::beginTransaction();
        try {
            $updates = [];

            // Mise à jour des relations pivots si nécessaire
            if ($task->user_id !== $request->user_id) {
                $updates['user_id'] = $request->user_id;
                DB::table('task_user')->insert(['task_id' => $task->id, 'user_id' => $request->user_id]);
            }

            if ($task->status_id !== $request->status_id) {
                $updates['status_id'] = $request->status_id;
                DB::table('task_status')->insert(['task_id' => $task->id, 'status_id' => $request->status_id]);
            }

            if ($task->priority_id !== $request->priority_id) {
                $updates['priority_id'] = $request->priority_id;
                DB::table('task_priority')->insert(['task_id' => $task->id, 'priority_id' => $request->priority_id]);
            }

            // Mise à jour de la tâche
            $task->update(array_merge($request->only([
                'title', 'description', 'start_date', 'due_date', 
                'end_date', 'deadline'
            ]), $updates));

            // Mise à jour des channels
            if ($request->has('channels')) {
                $task->channels()->sync($request->channels);
            }

            DB::commit();
            return response()->json($task);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Task update failed', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Supprime une tâche.
     */
    public function destroy(Task $task)
    {
        DB::beginTransaction();
        try {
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
