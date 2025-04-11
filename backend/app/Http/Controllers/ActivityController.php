<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Http\Requests\ActivityRequest;
use App\Http\Resources\ActivityResource;
use Illuminate\Http\Request;
use App\Models\User;
use App\Notifications\GenericNotification;
use Illuminate\Support\Facades\Log;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $query = Activity::with(['service', 'typeActivity','weight','status']);
     
    
        // Filtrer par serviceId si fourni
        if ($request->filled('serviceId')) {
            $query->where('service_id', $request->serviceId);
        }
    
        // 🔍 Recherche par titre (partiel)
        if ($request->filled('title')) {
            $query->where('title', 'LIKE', "%{$request->title}%");
        }

        // 🔍 Recherche par nom du service (partiel)
        if ($request->filled('service')) {
            $query->whereHas('service', function ($q) use ($request) {
                $q->where('name', 'LIKE', "%{$request->service}%");
            });
        }

        // 🔍 Recherche par type d'activité (partiel)
     
      
        // Controller Laravel
        if ($request->filled('typeActivity')) {
            if ($request->typeActivity === 'qtd') {
                $query->whereHas('typeActivity', function ($q) {
                    $q->whereNotIn('name', ['project', 'SR']);
                });
            } else {
                $query->whereHas('typeActivity', function ($q) use ($request) {
                    $q->where('name', 'LIKE', "%{$request->typeActivity}%");
                });
            }

        }

        // 🔍 Recherche par statut (partiel)
        if ($request->filled('status')) {
            $query->whereHas('status',function ($q) use($request) {
                $q->where('name', 'LIKE', "%{$request->status}%");
            });
        }

        // 🔍 Recherche par mois et année
        if ($request->filled('month') ) {
            $query->whereMonth('start_date', $request->month);}

        
        if ($request->filled('year') ) {
            $query->whereYear('start_date', $request->year);
        }

        if ($request->filled('page') && $request->filled('per_page')) {
            return ActivityResource::collection($query->paginate($request->per_page));
        } else {
            // Sinon, retourner toutes les activités sans pagination
            return ActivityResource::collection($query->get());
        }
    }

    public function store(ActivityRequest $request)
    {
        $activity = Activity::create($request->validated());
        $users = User::where('service_id', $activity->service_id)->get();
        $activity->load(['typeActivity']);
       
        
        
        foreach ($users as $user) {
            $user->notify(new GenericNotification([
                'title' => 'New Activity Announcement',
                'recipient_name' => $user->firstname, // Correction ici
                'activity_title' => $activity->title,
                'activity_type' => $activity->typeActivity->name,
                'start_date' => $activity->start_date,
                'url' => "http://localhost:3000/myactivities/{$activity->id}",

                'subject' => 'Important: New Activity Notification',
              'message' => "New activity (**{$activity->title}**) has been scheduled in your service. Click to view details."

            ]));
        }
        
        
        return new ActivityResource($activity->load(['service', 'typeActivity']));
    }        

    public function show($id)
    {
        $activity = Activity::with(['service', 'typeActivity','weight','status'])->find($id);
    
        if (!$activity) {
            return response()->json(['error' => 'Activity not found'], 404);
        }
    
        return new ActivityResource($activity);
    }

    public function update(ActivityRequest $request, $id)
    {
        $activity = Activity::with(['service', 'typeActivity'])->find($id);

        if (!$activity) {
            return response()->json(['message' => 'Activity not found.'], 404);
        }

        $activity->update($request->validated());
        return new ActivityResource($activity->load(['service', 'typeActivity']));
    }

    public function destroy($id)
    {
        $activity = Activity::with(['service', 'typeActivity'])->find($id);
        $activity->delete();
        return response()->json(['message' => 'Activity deleted']);
    }
}
