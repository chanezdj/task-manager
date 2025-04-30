<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ActivityRequest extends FormRequest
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
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'required|date',
            'due_date' => 'required|date|after_or_equal:start_date',
            //'end_date' => 'nullable|date|after_or_equal:start_date',
            'launch_date' => 'nullable|date|after_or_equal:start_date',
            'status_id' => 'required|exists:statuses,id',
            'service_id' => 'required|exists:services,id',
            'type_activity_id' => 'required|exists:type_activities,id',
        ];
    }
}
