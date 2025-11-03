<?php

namespace App\Models;

use Laravel\Sanctum\HasApiTokens;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory;

    protected $fillable = [
        'nom',
        'prenom',
        'telephone',
        'password',
        'role', // admin | user
    ];

    protected $hidden = ['mot_de_passe'];

    public function cours()
    {
        return $this->hasMany(Course::class);
    }

    public function paiements()
    {
        return $this->hasMany(Payment::class);
    }
}
