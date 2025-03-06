<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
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
            'email' => ['required', 'email', 'unique:users,email,'],
            'password' => ['required', 'min:8', 'confirmed'], // 'confirmed' nécessite un password_confirmation
            'registration_number' => ['required', 'string', 'unique:users,registration_number,'],
            'firstname' => ['required', 'string', 'max:255'],
            'lastname' => ['required', 'string', 'max:255'],
            'position' => ['required', 'string', 'max:255'],
            'service_id' => ['required', 'exists:services,id'],
        ];
    }
}
