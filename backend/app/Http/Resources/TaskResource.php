<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;

class TaskResource extends JsonResource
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
            'title' => $this->title,
            'description' => $this->description,
            'start_date' => $this->start_date,
            'due_date' => $this->due_date,
            'end_date' => $this->end_date,
            'deadline' => $this->deadline,
            'progress'=> $this->progress,

            // ✅ Utilisateur assigné actuellement
            'user' => $this->whenLoaded('user', function () {
                return [
                    'id' => $this->user->id,
                    'firstname' => $this->user->firstname,
                    'lastname' => $this->user->lastname,
                ];
            }),

            // ✅ Statut actuel
            'status' => $this->whenLoaded('status', function () {
                return [
                    'id' => $this->status->id,
                    'name' => $this->status->name,
                ];
            }),

            // ✅ Priorité actuelle
            'priority' => $this->whenLoaded('priority', function () {
                return [
                    'id' => $this->priority->id,
                    'name' => $this->priority->name,
                ];
            }),

            // ✅ Activité associée
            // 'activity' => new ActivityResource($this->whenLoaded('activity')),
            'activity' => [
                'id' => $this->activity->id,
                'title' => $this->activity->title,
                'description' => $this->activity->description,
                'start_date' => $this->activity->start_date,
                'due_date' => $this->activity->due_date,
                'type_activity' => $this->activity->typeActivity ? [
                    'id' => $this->activity->typeActivity->id,
                    'name' => $this->activity->typeActivity->name,
                ] : null
            ],
            // ✅ Channels (plusieurs à la fois)
            'channels' => $this->whenLoaded('channels', function () {
                return $this->channels->map(fn($channel) => [
                    'id' => $channel->id,
                    'name' => $channel->name,
                ]);
            }),

            'created_at' => Carbon::parse($this->created_at)->format('Y-m-d \T\i\m\e H:i:s'),
            'updated_at' => Carbon::parse($this->updated_at)->format('Y-m-d \T\i\m\e H:i:s'),
            // Historique des utilisateurs
            'users_history' => $this->users->map(function ($user) {
                return [
                    'id' => $user->id,
                    'firstname' => $user->firstname,
                    'lastname' => $user->lastname,
                    'email' => $user->email,
                    'assigned_at' => Carbon::parse($user->pivot->created_at)->format('Y-m-d \T\i\m\e H:i:s'), // Date d'assignation
                ];
            }),

            // Historique des statuts
            'statuses_history' => $this->statuses->map(function ($status) {
                return [
                    'id' => $status->id,
                    'name' => $status->name,
                    'changed_at' =>Carbon::parse($status->pivot->created_at)->format('Y-m-d \T\i\m\e H:i:s'), // Date du changement
                ];
            }),

            // Historique des priorités
            'priorities_history' => $this->priorities->map(function ($priority) {
                return [
                    'id' => $priority->id,
                    'name' => $priority->name,
                    'changed_at' => Carbon::parse($priority->pivot->created_at)->format('Y-m-d \T\i\m\e H:i:s'), // Date du changement
                ];
            }),
            
        ];
    }
}
