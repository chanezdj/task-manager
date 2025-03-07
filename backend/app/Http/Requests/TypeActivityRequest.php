<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TypeActivityRequest extends FormRequest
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
        'name' => 'required|string|max:255|unique:type_activities,name,' . ($this->route('typeActivity') ?? 'NULL'),
        ];
    }
    public function messages()
    {
        return [
            'name.required' => 'Le name du type d\'activité est obligatoire.',
            'name.unique' => 'Ce name existe déjà, veuillez en choisir un autre.',
        ];
    }
}
