<?php

namespace App\Observers;

use App\Models\Task;
use App\Models\Weight;

class TaskObserver
{
    /**
     * Handle the Task "created" event.
     */
    public function saved(Task $task)
    {
        $this->updateActivityMandays($task);
        $this->updateActivityWeight($task);
        $this->updateActivityEndDate($task);
    }
       /**
     * Handle the Task "deleted" event.
     */
    public function deleted(Task $task)
    {
        $this->updateActivityMandays($task);
        $this->updateActivityWeight($task);
        $this->updateActivityEndDate($task);

    }

    
    protected function updateActivityMandays(Task $task)
    {
        if ($task->activity_id) {
            $activity = $task->activity;

            $totalMandays = $activity->tasks()->sum('mandays');

            $activity->mandays = $totalMandays;
            $activity->save();
        }
    }
        // Met à jour le poids de l'activité basé sur les mandays
        protected function updateActivityWeight(Task $task)
        {
            if ($task->activity_id) {
                $activity = $task->activity;
    
                // Récupère le total des mandays de l'activité
                $totalMandays = $activity->mandays;
    
                // Détermine le poids de l'activité en fonction des mandays
                $weight = Weight::where('from', '<=', $totalMandays)->where('to', '>=', $totalMandays)->first();
                if (!$weight) {
                    $weight = Weight::orderBy('to', 'desc')->first();
                }
                if ($weight) {
                    // Met à jour le weight_id de l'activité
                    $activity->weight_id = $weight->id;
                    $activity->save();
                }
            }
        }
        protected function updateActivityEndDate(Task $task)
        {
            if ($task->activity_id) {
                $activity = $task->activity()->with('tasks')->first();

                if (!$activity) return;

                $endDates = $activity->tasks->pluck('end_date');

                $activity->end_date = $endDates->contains(null) ? null : $endDates->max();
                $activity->save();
            }
        }
        public function updated(Task $task)
{
    $this->updateActivityMandays($task);
    $this->updateActivityWeight($task);
    $this->updateActivityEndDate($task);
}




   

 


    // /**
    //  * Handle the Task "restored" event.
    //  */
    // public function restored(Task $task): void
    // {
    //     //
    // }

    // /**
    //  * Handle the Task "force deleted" event.
    //  */
    // public function forceDeleted(Task $task): void
    // {
    //     //
    // }
}
