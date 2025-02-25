<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    /**
     * Lister tous les utilisateurs avec leurs rôles.
     */
    public function index()
    {
        $users = User::with('roles')->get();
    
        return UserResource::collection($users);
    }
    /**
 * Afficher un utilisateur spécifique par ID.
 */
public function show($id)
{
    try {
        $user = User::with('roles')->findOrFail($id);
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
    public function update(Request $request, $id)
    {
        Log::info('Update User Request:', $request->all());

        // Validation des données
        $validator = Validator::make($request->all(), [
           // 'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $id,
            'password' => 'sometimes|string|min:6',
            'roles' => 'nullable|array',
            'roles.*' => 'exists:roles,id'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            $user = User::findOrFail($id);
            Log::info('User Found:', [$user]);

            // Mise à jour des informations utilisateur
            $user->update($request->only(['name', 'email', 'password']));

            // Mise à jour des rôles
            if ($request->has('roles')) {
                $user->roles()->syncWithPivotValues($request->roles, ['user_type' => User::class]);
            }

            return response()->json(['message' => 'User updated successfully', 'user' => $user]);
        } catch (ModelNotFoundException $e) {
            Log::error('User Not Found:', ['userId' => $id]);
            return response()->json(['error' => 'User not found'], 404);
        } catch (\Exception $e) {
            Log::error('Exception:', [$e->getMessage()]);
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

