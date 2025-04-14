<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Factories\HasFactory;
class Activity extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'description', 'start_date', 'due_date', 'end_date', 'status_id',
        'service_id', 'type_activity_id','mandays','weight_id',
        'title', 'description', 'launch_date',
    ];

    // Une activité appartient à un service
    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    // Une activité a un type d'activité
    public function typeActivity()
    {
        return $this->belongsTo(TypeActivity::class, 'type_activity_id');
    }
    public function weight()
{
    return $this->belongsTo(Weight::class);
}
public function status()
{
    return $this->belongsTo(Status::class);
}



    // Une activité possède plusieurs tâches
    public function tasks()
    {
        return $this->hasMany(Task::class);
    }
}
