<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;



class UserController extends Controller
{
    /**
     * Lister les utilisateurs selon les permissions.
     */
    public function index(Request $request)
    {
        $user = Auth::user();
     
    
        $query = User::with('service', 'roles');
    
        if ($user->hasPermission('view-user')) {
            // Si un filtre par service est fourni, on l’applique
            if ($request->filled('service_id')) {
                $query->where('service_id', $request->service_id);
            }
        } elseif ($user->hasPermission('view-my-users')) {
            // Ne montrer que les utilisateurs du même service que celui de l'utilisateur connecté
            $query->where('service_id', $user->service_id);
        } else {
            return response()->json(['error' => 'Unauthorized'], 403);
        }
    
        if ($request->filled('page') && $request->filled('per_page')) {
            return UserResource::collection($query->paginate($request->per_page));
        } else {
            // Sinon, retourner toutes les activités sans pagination
            return UserResource::collection($query->get());
        }
        return UserResource::collection($users);
    }
    

    /**
     * Afficher un utilisateur spécifique.
     */
    public function show($id)
    {
        try {
            $user = Auth::user();
            $targetUser = User::with('roles', 'service')->findOrFail($id);

            if ($user->hasPermission('view-user') || ($user->hasPermission('view-my-users') && $user->service_id === $targetUser->service_id)) {
                return new UserResource($targetUser);
            }

            return response()->json(['error' => 'Unauthorized'], 403);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'User not found'], 404);
        }
    }

    /**
     * Mettre à jour un utilisateur.
     */
    public function update(UserRequest $request, $id)
    {
        try {
            $user = Auth::user();
            $targetUser = User::findOrFail($id);

            if ($user->hasPermission('edit-user') || ($user->hasPermission('edit-my-users') && $user->service_id === $targetUser->service_id)) {
                $targetUser->update($request->only(['firstname', 'lastname', 'position', 'service_id', 'email','registration_number']));

                if ($request->has('roles')) {
                    $targetUser->roles()->syncWithPivotValues($request->roles, ['user_type' => User::class]);
                }

                return response()->json(['message' => 'User updated successfully', 'user' => new UserResource($targetUser)]);
            }

            return response()->json(['error' => 'Unauthorized'], 403);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'User not found'], 404);
        }
    }

    /**
     * Supprimer un utilisateur.
     */
    public function destroy($id)
    {
        try {
            $user = Auth::user();
            $targetUser = User::findOrFail($id);

            if ($user->hasPermission('delete-user') || ($user->hasPermission('delete-my-users') && $user->service_id === $targetUser->service_id)) {
                $targetUser->roles()->detach();
                $targetUser->delete();

                return response()->json(['message' => 'User deleted successfully']);
            }

            return response()->json(['error' => 'Unauthorized'], 403);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'User not found'], 404);
        }

    }
    public function getUserNotifications()
{
    $user = auth()->user();
    $notifications = $user->notifications()->orderBy('created_at', 'desc')->get();
    $unreadCount = $user->unreadNotifications()->count();

    return response()->json([
        'notifications' => $notifications,
        'unread_count' => $unreadCount,
    ]);
}

    

public function markAsRead($id)
{
    $notification = Auth::user()->notifications()->find($id);

    if (!$notification) {
        return response()->json(['error' => 'Notification non trouvée'], 404);
    }

    $notification->markAsRead();
    return response()->json(['message' => 'Notification marquée comme lue']);
}

}
