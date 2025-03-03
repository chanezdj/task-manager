<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    /**
     * Lister tous les utilisateurs avec leurs rôles.
     */
    public function index()
    {
        $users = User::with('service','roles')->paginate(20);
    
        return UserResource::collection($users);
    }
    /**
 * Afficher un utilisateur spécifique par ID.
 */

public function show($id)
{
    try {
        $user = User::with('roles', 'service')->findOrFail($id);
        return new UserResource($user);
    } catch (ModelNotFoundException $e) {
        return response()->json(['error' => 'User not found'], 404);
    } catch (\Exception $e) {
        return response()->json(['error' => 'An error occurred while retrieving the user'], 500);
    }
}


    /**
     * Mettre à jour un utilisateur et ses rôles.
     */
    public function update(UserRequest $request, $id)
    {
        try {
            $user = User::findOrFail($id);
            Log::info('User Found:', [$user]);

            // Mise à jour des informations utilisateur
            $user->update($request->only(['firstname', 'lastname', 'position', 'service_id', 'email']));

            // Mise à jour des rôles
            if ($request->has('roles')) {
                $user->roles()->syncWithPivotValues($request->roles, ['user_type' => User::class]);
            }

            return response()->json(['message' => 'User updated successfully', 'user' => $user]);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'User not found'], 404);
        } catch (\Exception $e) {
         
            return response()->json(['error' => 'An error occurred while updating the user'], 500);
        }
    }

    /**
     * Supprimer un utilisateur.
     */
    public function destroy($id)
    {
        try {
            $user = User::findOrFail($id);
            $user->roles()->detach(); // Supprimer les rôles associés avant suppression
            $user->delete();

            return response()->json(['message' => 'User deleted successfully']);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'User not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while deleting the user'], 500);
        }
    }
}

