<?php

namespace App\Http\Controllers;

use App\Http\Requests\RoleRequest;
use App\Http\Resources\RoleResource;
use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class RoleController extends Controller
{
    /**
     * Liste tous les rôles avec leurs permissions
     */
    public function index()
    {
        $roles = Role::with('permissions')->get();
        return RoleResource::collection($roles);
    }

    /**
     * Affiche un rôle spécifique avec ses permissions
     */
    public function show($id)
    {
        try {
            $role = Role::with('permissions')->findOrFail($id);
            return new RoleResource($role);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'Role not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while retrieving the role'], 500);
        }
    }

    /**
     * Crée un nouveau rôle et lui assigne des permissions
     */
    public function store(RoleRequest $request)
    {
        try {
            $role = Role::create(['name' => $request->name]);

            if ($request->has('permissions')) {
                $role->permissions()->sync($request->permissions);
            }

            return response()->json(['message' => 'Role created successfully', 'role' => $role], 201);
        } catch (\Exception $e) {
            Log::error('Error creating role:', [$e->getMessage()]);
            return response()->json(['error' => 'An error occurred while creating the role'], 500);
        }
    }

    /**
     * Met à jour un rôle et ses permissions
     */
    public function update(RoleRequest $request, $id)
    {
        try {
            $role = Role::findOrFail($id);
            $role->update(['name' => $request->name]);

            if ($request->has('permissions')) {
                $role->permissions()->sync($request->permissions);
            }

            return response()->json(['message' => 'Role updated successfully', 'role' => $role]);
        } catch (ModelNotFoundException $e) {
            Log::error('Role Not Found:', ['roleId' => $id]);
            return response()->json(['error' => 'Role not found'], 404);
        } catch (\Exception $e) {
            Log::error('Exception:', [$e->getMessage()]);
            return response()->json(['error' => 'An error occurred while updating the role'], 500);
        }
    }
    public function permissions()
    {
        $permissions = Permission::all()->groupBy('display_name');
        return response()->json($permissions);
    }
    
    
    /**
     * Supprime un rôle et détache ses permissions
     */
    public function destroy($id)
    {
        try {
            $role = Role::findOrFail($id);
            $role->permissions()->detach(); // Supprimer les permissions associées avant suppression
            $role->delete();

            return response()->json(['message' => 'Role deleted successfully']);
        } catch (ModelNotFoundException $e) {
            return response()->json(['error' => 'Role not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while deleting the role'], 500);
        }
    }
}
