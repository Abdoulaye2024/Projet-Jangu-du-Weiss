<?php

namespace App\Http\Controllers;

use App\Models\Quiz;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    public function index()
    {
        return Quiz::with('cours')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'titre' => 'required|string|max:255',
            'cours_id' => 'required|exists:cours,id',
            'questions' => 'required|array'
        ]);

        $quiz = Quiz::create([
            'titre' => $request->titre,
            'cours_id' => $request->cours_id,
            'questions' => $request->questions
        ]);

        return response()->json(['message' => 'Quiz ajouté', 'quiz' => $quiz]);
    }

    public function destroy(Quiz $quiz)
    {
        $quiz->delete();
        return response()->json(['message' => 'Quiz supprimé']);
    }
}
