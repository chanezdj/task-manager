<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;
use App\Models\User;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run()
    {
        // Récupérer les rôles existants
        $manager = Role::where('name', 'manager')->first();
        $developer = Role::where('name', 'developer')->first();

        if (!$manager || !$developer) {
            dd("Erreur : Les rôles 'manager' et 'developer' doivent exister avant d'exécuter ce seeder.");
        }

        // Récupérer les permissions existantes
        $editUser = Permission::where('name', 'edit-user')->first();
        $deleteUser = Permission::where('name', 'delete-user')->first();
        $assignRole = Permission::where('name', 'assign-role')->first();

        if (!$editUser || !$deleteUser || !$assignRole) {
            dd("Erreur : Les permissions doivent être créées avant d'exécuter ce seeder.");
        }

        // Assigner permissions au rôle Manager (évite les doublons)
        $manager->permissions()->syncWithoutDetaching([
            $editUser->id, 
            $deleteUser->id, 
            $assignRole->id
        ]);

        // Assigner un rôle à un utilisateur
        $user1 = User::find(2);
        if ($user1) {
            $user1->roles()->attach($manager->id);
        }

        $user2 = User::find(3);
        if ($user2) {
            $user2->roles()->attach($developer->id);
        }
    }
}
