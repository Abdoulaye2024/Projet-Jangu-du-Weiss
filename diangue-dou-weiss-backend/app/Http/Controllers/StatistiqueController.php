<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Course;
use App\Models\Payment;
use Illuminate\Http\Request;

class StatistiqueController extends Controller
{
    public function index()
    {
        return response()->json([
            'nb_users' => User::count(),
            'nb_courses' => Course::count(),
            'nb_paiements' => Payment::count(),
            'revenu_total' => Payment::sum('montant'),
        ]);
    }
}
