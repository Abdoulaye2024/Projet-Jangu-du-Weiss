<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    use HasFactory;

    protected $fillable = [
        'quiz_id', 'question', 'choix_1', 'choix_2', 'choix_3', 'reponse_correcte'
    ];

    public function quiz()
    {
        return $this->belongsTo(Quiz::class);
    }
}
