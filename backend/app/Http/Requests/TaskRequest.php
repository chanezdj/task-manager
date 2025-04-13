<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TaskRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'due_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'mandays' => 'nullable|numeric|min:0', 
            'status_id' => 'required|exists:statuses,id',
            'priority_id' => 'nullable|exists:priorities,id',

            'user_id' => 'required|exists:users,id',
            'activity_id' => 'required|exists:activities,id',
           'progress' => 'nullable|numeric|min:0|max:100',
            'channels' => 'nullable|array',
            'channels.*' => 'exists:channels,id'
        ];
    }
}
