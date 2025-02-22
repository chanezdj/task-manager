<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\User;
use App\Models\Permission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class RoleController extends Controller
{
    public function store(Request $request)
    {
        // Validation des données
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255|unique:roles,name',
            'permissions' => 'nullable|array',
            'permissions.*' => 'exists:permissions,id' // Vérifie que chaque permission existe
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            $role = Role::create(['name' => $request->name]);

            if ($request->has('permissions') && is_array($request->permissions)) {
                $role->permissions()->sync($request->permissions);
            }

            return response()->json(['message' => 'Role created successfully', 'role' => $role], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while creating the role'], 500);
        }
    }

    public function assignRole(Request $request, $userId)
{
    Log::info('Raw Input:', [$request->getContent()]);
    Log::info('Request Data:', $request->all());

    // Validation de la requête
    $validator = Validator::make($request->all(), [
        'roles' => 'required|array',
        'roles.*' => 'exists:roles,id'
    ]);

    if ($validator->fails()) {
        Log::error('Validation Failed:', $validator->errors()->toArray());
        return response()->json(['errors' => $validator->errors()], 422);
    }

    try {
        $user = User::findOrFail($userId); // Vérifie que l'utilisateur existe
        Log::info('User Found:', [$user]);

        // Debug des rôles avant d'assigner
        Log::info('Roles to Assign:', $request->roles);

        $user->roles()->syncWithPivotValues($request->roles, ['user_type' => User::class]);

        return response()->json(['message' => 'Roles assigned successfully']);
    } catch (ModelNotFoundException $e) {
        Log::error('User Not Found:', ['userId' => $userId]);
        return response()->json(['error' => 'User not found'], 404);
    } catch (\Exception $e) {
        Log::error('Exception:', [$e->getMessage()]);
        return response()->json(['error' => 'An error occurred while assigning roles'], 500);
    }
}


    public function assignPermission(Request $request, $roleId)
    {
        // Validation des données
        $validator = Validator::make($request->all(), [
            'permissions' => 'required|array',
            'permissions.*' => 'exists:permissions,id' // Vérifie que chaque permission existe
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            $role = Role::findOrFail($roleId); // Vérification de l'existence du rôle

            if (is_array($request->permissions)) {
                $role->permissions()->sync($request->permissions);
            }

            return response()->json(['message' => 'Permissions assigned successfully']);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'Role not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while assigning permissions'], 500);
        }
    }
}
