<?php

namespace App\Http\Controllers;

use App\Models\Quiz;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class QuizzesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // Récupère tous les quizzes avec leurs cours associés
            $quizzes = Quiz::with('course')->get();

            return response()->json([
                'success' => true,
                'data' => $quizzes,
                'count' => $quizzes->count()
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des quiz',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            // Validation des données
            $validated = $request->validate([
                'titre' => 'required|string|max:255',
                'description' => 'nullable|string',
                'cours_id' => 'required|exists:courses,id',
                'questions' => 'required|array|min:1',
                'questions.*.question' => 'required|string',
                'questions.*.type' => 'required|in:choix_multiple,vrai_faux,texte_libre',
                'questions.*.reponse_correcte' => 'required|string',
                'questions.*.points' => 'required|integer|min:1|max:20',
                'questions.*.options' => 'nullable|array',
            ]);

            // Création du quiz
            $quiz = Quiz::create($validated);

            // Chargement de la relation course pour la réponse
            $quiz->load('course');

            return response()->json([
                'success' => true,
                'message' => 'Quiz créé avec succès',
                'data' => $quiz
            ], 201);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la création du quiz',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        try {
            $quiz = Quiz::with('course')->findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => $quiz
            ], 200);

        } catch (ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz non trouvé'
            ], 404);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération du quiz',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        try {
            // Recherche du quiz
            $quiz = Quiz::findOrFail($id);

            // Validation des données
            $validated = $request->validate([
                'titre' => 'required|string|max:255',
                'description' => 'nullable|string',
                'cours_id' => 'required|exists:courses,id',
                'questions' => 'required|array|min:1',
                'questions.*.question' => 'required|string',
                'questions.*.type' => 'required|in:choix_multiple,vrai_faux,texte_libre',
                'questions.*.reponse_correcte' => 'required|string',
                'questions.*.points' => 'required|integer|min:1|max:20',
                'questions.*.options' => 'nullable|array',
            ]);

            // Mise à jour du quiz
            $quiz->update($validated);

            // Rechargement de la relation course
            $quiz->load('course');

            return response()->json([
                'success' => true,
                'message' => 'Quiz modifié avec succès',
                'data' => $quiz
            ], 200);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);

        } catch (ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz non trouvé'
            ], 404);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la mise à jour du quiz',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        try {
            $quiz = Quiz::findOrFail($id);
            $quiz->delete();

            return response()->json([
                'success' => true,
                'message' => 'Quiz supprimé avec succès'
            ], 200);

        } catch (ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz non trouvé'
            ], 404);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la suppression du quiz',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Récupère les quizzes d'un cours spécifique
     */
    public function getByCourse($courseId)
    {
        try {
            $quizzes = Quiz::with('course')
                ->forCourse($courseId)
                ->get();

            return response()->json([
                'success' => true,
                'data' => $quizzes,
                'count' => $quizzes->count()
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des quiz du cours',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}