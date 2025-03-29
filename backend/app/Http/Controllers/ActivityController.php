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
        $query = Activity::with(['service', 'typeActivity']);

         // Vérifier si un serviceId est passé en paramètre
         if ($request->has('serviceId')) {
        $query->where('service_id', $request->serviceId);
        }

        return ActivityResource::collection($query->paginate(10));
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
        $activity = Activity::with(['service', 'typeActivity'])->find($id);
    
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
