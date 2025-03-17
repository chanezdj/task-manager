<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Http\Requests\ActivityRequest;
use App\Http\Resources\ActivityResource;
use Illuminate\Http\Request;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $query = Activity::with(['service', 'typeActivity']);

         // Vérifier si un serviceId est passé en paramètre
         if ($request->has('serviceId')) {
        $query->where('service_id', $request->serviceId);
        }

        return ActivityResource::collection($query->get());
    }

    public function store(ActivityRequest $request)
    {
        $activity = Activity::create($request->validated());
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
