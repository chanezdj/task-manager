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
            'mandays' => $this->mandays,
            'progress' => $this->progress,

            // ✅ Utilisateur assigné actuellement
            'user' => $this->whenLoaded('user', fn () => [
                'id' => $this->user->id,
                'firstname' => $this->user->firstname,
                'lastname' => $this->user->lastname,
            ]),

            // ✅ Statut actuel
            'status' => $this->whenLoaded('status', fn () => [
                'id' => $this->status->id,
                'name' => $this->status->name,
                'color'=>$this->status->color,
            ]),

            // ✅ Priorité actuelle
            'priority' => $this->whenLoaded('priority', fn () => [
                'id' => $this->priority->id,
                'name' => $this->priority->name,
            ]),

            // ✅ Activité associée
            'activity' => $this->whenLoaded('activity', fn () => [
                'id' => $this->activity->id,
                'title' => $this->activity->title,
                'description' => $this->activity->description,
                'start_date' => $this->activity->start_date,
                'due_date' => $this->activity->due_date,
                'type_activity' => optional($this->activity->typeActivity, fn () => [
                    'id' => $this->activity->typeActivity->id,
                    'name' => $this->activity->typeActivity->name,
                ]),
                'service_id'=>$this->activity->service_id,
            ]),

            // ✅ Channels (plusieurs à la fois)
            'channels' => $this->whenLoaded('channels', fn () => 
                $this->channels->map(fn ($channel) => [
                    'id' => $channel->id,
                    'name' => $channel->name,
                ])
            ),

            // ✅ Dates formatées correctement
            'created_at' => Carbon::parse($this->created_at)->format('Y-m-d H:i:s'),
            'updated_at' => Carbon::parse($this->updated_at)->format('Y-m-d H:i:s'),

            // ✅ Historique des utilisateurs (trié par date d'assignation descendante)
            'users_history' => $this->whenLoaded('users', function () {
                if ($this->users->isNotEmpty()) {
                    return $this->users
                        ->sortByDesc(fn ($user) => Carbon::parse($user->pivot->created_at))
                        ->map(fn ($user) => [
                            'id' => $user->id,
                            'firstname' => $user->firstname,
                            'lastname' => $user->lastname,
                            'email' => $user->email,
                            'assigned_at' => Carbon::parse($user->pivot->created_at)->format('Y-m-d H:i:s'),
                        ])
                        ->values();
                }
                return [];
            }),

            // ✅ Historique des statuts (trié par date de changement descendante)
            'statuses_history' => $this->whenLoaded('statuses', fn () => 
                $this->statuses
                    ->sortByDesc(fn ($status) => Carbon::parse($status->pivot->created_at))
                    ->map(fn ($status) => [
                        'id' => $status->id,
                        'name' => $status->name,
                        'changed_at' => Carbon::parse($status->pivot->created_at)->format('Y-m-d H:i:s'),
                    ])
                    ->values()
            ),

            // ✅ Historique des priorités (trié par date de changement descendante)
            'priorities_history' => $this->whenLoaded('priorities', fn () => 
                $this->priorities
                    ->sortByDesc(fn ($priority) => Carbon::parse($priority->pivot->created_at))
                    ->map(fn ($priority) => [
                        'id' => $priority->id,
                        'name' => $priority->name,
                        'changed_at' => Carbon::parse($priority->pivot->created_at)->format('Y-m-d H:i:s'),
                    ])
                    ->values()
            ),
        ];
    }
}
