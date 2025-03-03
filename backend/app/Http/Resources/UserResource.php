<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'registration_number' => $this->registration_number,
            'firstname' => $this->firstname,
            'lastname' => $this->lastname,
            'position' => $this->position,
            'service_id' => $this->service_id,
            'email' => $this->email,
            'permissions'=>$this->roles->flatMap->permissions->pluck('name')->unique(),

            'roles' => $this->roles->map(fn($role) => [
                'id' => $role->id,
                'name' => $role->name
            ]),

            // Optionnel : Inclure les détails du service si nécessaire
            'service' => $this->whenLoaded('service', fn() => [
                'id' => $this->service->id,
                'name' => $this->service->name,
            ]),
        ];

    }
}
