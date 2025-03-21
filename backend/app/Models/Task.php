<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'description', 'start_date', 'due_date', 'end_date', 'deadline', 
        'status_id', 'priority_id', 'user_id', 'activity_id','progress'
    ];

    // Utilisateur assigné actuellement à la tâche
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // Historique des utilisateurs de la tâche
    public function users()
    {
        return $this->belongsToMany(User::class, 'task_user')->withTimestamps();
    }

    // Statut actuel de la tâche
    public function status()
    {
        return $this->belongsTo(Status::class, 'status_id');
    }

    // Historique des statuts
    public function statuses()
    {
        return $this->belongsToMany(Status::class, 'task_status')->withTimestamps();
    }

    // Priorité actuelle
    public function priority()
    {
        return $this->belongsTo(Priority::class, 'priority_id');
    }

    // Historique des priorités
    public function priorities()
    {
        return $this->belongsToMany(Priority::class, 'task_priority')->withTimestamps();
    }

    // Les channels actuels de la tâche
    public function channels()
    {
        return $this->belongsToMany(Channel::class);
    }

    // Activité associée à la tâche
    public function activity()
    {
        return $this->belongsTo(Activity::class, 'activity_id');
    }
}
