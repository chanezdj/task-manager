<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;
class ActivityResource extends JsonResource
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
            'launch_date'=>$this->launch_date,
            'mandays'=>$this->mandays,
            'weight' => new WeightResource($this->whenLoaded('weight')),

            'service' => new ServiceResource($this->whenLoaded('service')),
                  // ✅ Statut actuel
            'status' => $this->whenLoaded('status', fn () => [
                'id' => $this->status->id,
                'name' => $this->status->name,
                'color' => $this->status->color,
            ]),
            'type_activity' => new TypeActivityResource($this->whenLoaded('typeActivity')), 
            'created_at' => Carbon::parse($this->created_at)->format('Y-m-d \T\i\m\e H:i:s'),
            'updated_at' => Carbon::parse($this->updated_at)->format('Y-m-d \T\i\m\e H:i:s'),
        ];
        }
}
