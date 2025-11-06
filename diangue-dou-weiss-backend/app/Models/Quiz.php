<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{
    use HasFactory;

    // Le nom de la table (au cas où il diffère du nom du modèle)
    protected $table = 'quizzes';

    // Champs remplissables
    protected $fillable = [
        'titre', 
        'description', 
        'cours_id',
        'questions'
    ];

    // Casts des attributs
    protected $casts = [
        'questions' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Relation avec le modèle Course
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'cours_id');
    }

    /**
     * Accesseur pour le nom du cours
     */
    public function getCourseNameAttribute()
    {
        return $this->course ? $this->course->titre : 'Cours inconnu';
    }

    /**
     * Accesseur pour le nombre total de points
     */
    public function getTotalPointsAttribute()
    {
        if (empty($this->questions)) {
            return 0;
        }

        return collect($this->questions)->sum('points');
    }

    /**
     * Accesseur pour le nombre de questions
     */
    public function getQuestionsCountAttribute()
    {
        if (empty($this->questions)) {
            return 0;
        }

        return count($this->questions);
    }

    /**
     * Scope pour les quizzes d'un cours spécifique
     */
    public function scopeForCourse($query, $courseId)
    {
        return $query->where('cours_id', $courseId);
    }

    /**
     * Scope pour les quizzes avec un minimum de questions
     */
    public function scopeWithMinimumQuestions($query, $minQuestions = 1)
    {
        return $query->whereRaw('JSON_LENGTH(questions) >= ?', [$minQuestions]);
    }
}