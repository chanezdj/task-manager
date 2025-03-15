<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CommentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return True;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'content' => 'required|string|max:1000',
            'user_id' => 'required|exists:users,id',
            'activity_id' => 'required|exists:activities,id',
            'files' => 'nullable|array|max:5', // Max 5 fichiers (optionnel)
            'files.*' => 'file|max:20480',
        ];
    }

    /**
     * Messages personnalisés d'erreur.
     */
    public function messages()
    {
        return [
            'content.required' => 'Le contenu du commentaire est obligatoire.',
            'user_id.required' => 'L\'ID utilisateur est obligatoire.',
            'activity_id.required' => 'L\'ID de l\'activité est obligatoire.',
            'files.*.file' => 'Le fichier doit être un fichier valide.',
            'files.*.max' => 'Chaque fichier ne doit pas dépasser 2MB.',
        ];
    }
    
}

