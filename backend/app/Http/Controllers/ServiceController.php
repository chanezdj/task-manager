<?php

namespace App\Http\Controllers;

use App\Http\Resources\ServiceResource;
use App\Models\Service;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class ServiceController extends Controller
{
    public function index(){
        $services= Service::with('users')->get();
        return ServiceResource::collection($services);
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255|unique:services,name',
            'users' => 'nullable|array',
            'users.*' => 'exists:users,id',
        ]);
    
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }
    
        try {
            $service = Service::create(['name' => $request->name]);
    
            // Mettre à jour la colonne service_id des users sélectionnés
            if ($request->has('users')) {
                User::whereIn('id', $request->users)->update(['service_id' => $service->id]);
            }
    
            return response()->json([
                'message' => 'Service created successfully',
                'service' => new ServiceResource($service)
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while creating the service'], 500);
        }
    }
    
    public function show($id)
    {
        try {
            $Service = Service::with('users')->findOrFail($id);
            return new ServiceResource($Service);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'Service not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while retrieving the Service'], 500);
        }
    }
    /**
     * Met à jour un service et ses users
     */
    public function update(Request $request, $id)
{
    $validator = Validator::make($request->all(), [
        'name' => 'sometimes|string|max:255|unique:services,name,' . $id,
        'users' => 'nullable|array',
        'users.*' => 'exists:users,id',
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    try {
        $service = Service::findOrFail($id);

        // Mise à jour du nom du service
        if ($request->has('name')) {
            $service->update(['name' => $request->name]);
        }

        // Mettre à jour les utilisateurs associés à ce service
        if ($request->has('users')) {
            User::where('service_id', $id)->update(['service_id' => null]); // Supprimer l'affectation des anciens users
            User::whereIn('id', $request->users)->update(['service_id' => $id]);
        }

        return response()->json(['message' => 'Service updated successfully', 'service' => new ServiceResource($service)]);
    } catch (ModelNotFoundException $e) {
        return response()->json(['error' => 'Service not found'], 404);
    } catch (\Exception $e) {
        return response()->json(['error' => 'An error occurred while updating the service'], 500);
    }
}

 
    /**
     * Supprime un service et détache ses users
     */

     public function destroy($id)
{
    try {
        $service = Service::findOrFail($id);

        // Retirer l'affectation des utilisateurs avant la suppression du service
        User::where('service_id', $id)->update(['service_id' => null]);

        $service->delete();

        return response()->json(['message' => 'Service deleted successfully']);
    } catch (ModelNotFoundException $e) {
        return response()->json(['error' => 'Service not found'], 404);
    } catch (\Exception $e) {
        return response()->json(['error' => 'An error occurred while deleting the service'], 500);
    }
}

   
}



