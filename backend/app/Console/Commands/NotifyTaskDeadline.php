<?php

namespace App\Console\Commands;

use App\Models\Task;
use App\Notifications\GenericNotification;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class NotifyTaskDeadline extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:notify-task-deadline';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send a notification 24 hours before the task deadline';


    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('La commande app:notify-task-deadline est bien exécutée !');
        Log::info('⏰ Commande app:notify-task-deadline exécutée automatiquement !');
        $tomorrow = Carbon::now()->addDay()->toDateString(); // Date de demain

        $tasks = Task::whereDate('due_date', $tomorrow)->whereNotNull('user_id')->get();
        if ($tasks->isEmpty()) {
            $this->info('Aucune tâche à notifier.');
            Log::info('Aucune tâche trouvée.');
            return;
        }
    
        foreach ($tasks as $task) {
            $user = $task->user; // Récupère l'utilisateur assigné
            Log::info('Tâche trouvée.', ['user_id' => $user->id, 'user_email' => $user->email]);

            if ($user) {
                $data = [
                    'title' => '📌 Task Deadline Reminder',
                    'recipient_name' => $user->firstname ?? 'User',
                    'task_title' => $task->title,
                    'activity_title' => $task->activity->title ?? 'N/A',
                    'activity_type' => $task->activity->typeActivity->name ?? 'N/A',
                    'due_date' => $task->due_date,
                    'url' => url('/tasks/' . $task->id),
                    'message' => "The task **\"{$task->title}\"** is due tomorrow. Please ensure it is completed on time.",
                ];

                $user->notify(new GenericNotification($data));

                $this->info("📢 Notification envoyée à {$user->email} pour la tâche '{$task->title}'");
            }
        }
    }
}
