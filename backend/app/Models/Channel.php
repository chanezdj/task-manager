<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Channel extends Model
{
    use HasFactory, SoftDeletes;
    
    protected $fillable = ['name'];
}
