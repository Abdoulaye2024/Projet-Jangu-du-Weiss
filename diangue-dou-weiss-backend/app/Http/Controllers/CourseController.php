<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; // ✅ AJOUTEZ CETTE LIGNE


// class CourseController extends Controller // ✅ CORRECT - CourseController
// {
//     public function index()
//     {
//         try {
//             $courses = Course::all();
//             return response()->json($courses);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'message' => 'Erreur lors de la récupération des cours',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     public function store(Request $request)
//     {
//         try {
//             $request->validate([
//                 'titre' => 'required|string|max:255',
//                 'description' => 'nullable|string',
//                 'video' => 'required|file|mimes:mp4,mov,avi,mkv,webm|max:512000',
//             ]);

//             if (!auth()->check()) {
//                 return response()->json([
//                     'message' => 'Utilisateur non authentifié'
//                 ], 401);
//             }

//             $path = $request->file('video')->store('videos', 'public');

//             $course = Course::create([
//                 'titre' => $request->titre,
//                 'description' => $request->description,
//                 'video_url' => '/storage/' . $path,
//                 'user_id' => auth()->id(),
//             ]);

//             return response()->json([
//                 'message' => 'Cours ajouté avec succès',
//                 'course' => $course,
//             ], 201);

//         } catch (\Illuminate\Validation\ValidationException $e) {
//             return response()->json([
//                 'message' => 'Erreur de validation',
//                 'errors' => $e->errors()
//             ], 422);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'message' => 'Erreur lors de la création du cours',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     public function show($id)
//     {
//         try {
//             $course = Course::findOrFail($id);
//             return response()->json($course);
//         } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
//             return response()->json([
//                 'message' => 'Cours non trouvé'
//             ], 404);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'message' => 'Erreur lors de la récupération du cours',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     public function update(Request $request, $id)
//     {
//         try {
//             $course = Course::findOrFail($id);

//             $request->validate([
//                 'titre' => 'required|string|max:255',
//                 'description' => 'nullable|string',
//                 'video' => 'nullable|file|mimes:mp4,mov,avi,mkv,webm|max:512000',
//             ]);

//             $data = [
//                 'titre' => $request->titre,
//                 'description' => $request->description,
//             ];

//             if ($request->hasFile('video')) {
//                 if ($course->video_url) {
//                     $oldPath = str_replace('/storage/', '', $course->video_url);
//                     Storage::disk('public')->delete($oldPath);
//                 }

//                 $path = $request->file('video')->store('videos', 'public');
//                 $data['video_url'] = '/storage/' . $path;
//             }

//             $course->update($data);

//             return response()->json([
//                 'message' => 'Cours mis à jour avec succès',
//                 'course' => $course,
//             ]);

//         } catch (\Illuminate\Validation\ValidationException $e) {
//             return response()->json([
//                 'message' => 'Erreur de validation',
//                 'errors' => $e->errors()
//             ], 422);
//         } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
//             return response()->json([
//                 'message' => 'Cours non trouvé'
//             ], 404);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'message' => 'Erreur lors de la mise à jour du cours',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     public function destroy($id)
//     {
//         try {
//             $course = Course::findOrFail($id);

//             if ($course->video_url) {
//                 $path = str_replace('/storage/', '', $course->video_url);
//                 Storage::disk('public')->delete($path);
//             }

//             $course->delete();

//             return response()->json([
//                 'message' => 'Cours supprimé avec succès'
//             ]);

//         } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
//             return response()->json([
//                 'message' => 'Cours non trouvé'
//             ], 404);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'message' => 'Erreur lors de la suppression du cours',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }
// }


class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $courses = Course::all();
            return response()->json($courses);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur lors de la récupération des cours',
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
            $request->validate([
                'titre' => 'required|string|max:255',
                'description' => 'nullable|string',
                'video' => 'required|file|mimes:mp4,mov,avi,mkv,webm|max:512000',
            ]);

            // Vérifier si l'utilisateur est authentifié
            if (!auth()->check()) {
                return response()->json([
                    'message' => 'Utilisateur non authentifié'
                ], 401);
            }

            // 📁 Enregistrer la vidéo dans storage/app/public/videos
            $path = $request->file('video')->store('videos', 'public');

            $course = Course::create([
                'titre' => $request->titre,
                'description' => $request->description,
                'video_url' => '/storage/' . $path,
                'user_id' => auth()->id(),
            ]);

            return response()->json([
                'message' => 'Cours ajouté avec succès',
                'course' => $course,
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur lors de la création du cours',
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
            $course = Course::findOrFail($id);
            return response()->json($course);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Cours non trouvé'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur lors de la récupération du cours',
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
            $course = Course::findOrFail($id);

            $request->validate([
                'titre' => 'required|string|max:255',
                'description' => 'nullable|string',
                'video' => 'nullable|file|mimes:mp4,mov,avi,mkv,webm|max:512000',
            ]);

            $data = [
                'titre' => $request->titre,
                'description' => $request->description,
            ];

            // 📦 Si une nouvelle vidéo est envoyée
            if ($request->hasFile('video')) {
                // Supprimer l'ancienne vidéo si elle existe
                if ($course->video_url) {
                    $oldPath = str_replace('/storage/', '', $course->video_url);
                    Storage::disk('public')->delete($oldPath); // ✅ CORRIGÉ
                }

                $path = $request->file('video')->store('videos', 'public');
                $data['video_url'] = '/storage/' . $path;
            }

            $course->update($data);

            return response()->json([
                'message' => 'Cours mis à jour avec succès',
                'course' => $course,
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Cours non trouvé'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur lors de la mise à jour du cours',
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
            $course = Course::findOrFail($id);

            // Supprimer la vidéo associée
            if ($course->video_url) {
                $path = str_replace('/storage/', '', $course->video_url);
                Storage::disk('public')->delete($path); // ✅ CORRIGÉ
            }

            $course->delete();

            return response()->json([
                'message' => 'Cours supprimé avec succès'
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Cours non trouvé'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur lors de la suppression du cours',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}