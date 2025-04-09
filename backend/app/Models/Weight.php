<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Weight extends Model
{
    use HasFactory;

    // Si tu veux spécifier les champs autorisés pour une insertion en masse
    protected $fillable = ['name', 'color', 'from', 'to'];

    // Si tu veux que Laravel gère l'association avec Activity, ajoute cette méthode
    public function activities()
    {
        return $this->hasMany(Activity::class);
    }
}
