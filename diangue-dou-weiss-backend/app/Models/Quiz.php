<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{
    use HasFactory;

    protected $fillable = ['titre', 'cours_id', 'questions'];

    protected $casts = ['questions' => 'array'];

    public function cours()
    {
        return $this->belongsTo(Cours::class);
    }
}
