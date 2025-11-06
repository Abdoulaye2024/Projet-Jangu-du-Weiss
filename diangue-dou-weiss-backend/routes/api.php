
 <?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\QuizzesController ;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\DashboardController;

// // --- Auth ---
// Route::post('/register', [AuthController::class, 'register']);
// Route::post('/login', [AuthController::class, 'login']);

// // pour tester la connexion au backend
// Route::get('/test', function () {
//     return response()->json(['message' => 'Backend Laravel connecté avec succès le front est en attente !']);
// });

// // --- Routes protégées ---
// Route::middleware('auth:sanctum')->group(function () {

//     // Utilisateur
//     Route::get('/users', [UserController::class, 'index']);
//     Route::get('/users/{id}', [UserController::class, 'show']);
//     Route::delete('/users/{id}', [UserController::class, 'update']);
//     Route::delete('/users/{id}', [UserController::class, 'destroy']);

//     // Cours
//     Route::get('/courses', [CourseController::class, 'index']);
//     Route::post('/courses', [CourseController::class, 'store']);
//     Route::get('/courses/{id}', [CourseController::class, 'show']);
//     Route::put('/courses/{id}', [CourseController::class, 'update']);
//     Route::delete('/courses/{id}', [CourseController::class, 'destroy']);

//     // Quiz
//     Route::get('/quizzes', [QuizController::class, 'index']);
//     Route::post('/quizzes', [QuizController::class, 'store']);
//     Route::get('/quizzes/{id}', [QuizController::class, 'show']);
//     Route::put('/quizzes/{id}', [QuizController::class, 'update']);
//     Route::delete('/quizzes/{id}', [QuizController::class, 'destroy']);

//     // Paiement
//     Route::get('/payments', [PaymentController::class, 'index']);
//     Route::post('/payments', [PaymentController::class, 'store']);

//     // Tableau de bord
//     Route::get('/dashboard', [DashboardController::class, 'index']);
// });


// --- Auth ---
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// pour tester la connexion au backend
Route::get('/test', function () {
    return response()->json(['message' => 'Backend Laravel connecté avec succès !']);
});

// --- Routes protégées ---
Route::middleware('auth:sanctum')->group(function () {

    // 🔹 Utilisateurs
    Route::get('/users', [UserController::class, 'index']);
    Route::get('/users/{id}', [UserController::class, 'show']);
    Route::post('/users', [UserController::class, 'store']); // <-- ajouter cette ligne
    Route::put('/users/{id}', [UserController::class, 'update']); // ✅ Correction ici
    Route::delete('/users/{id}', [UserController::class, 'destroy']);

    // // 🔹 Cours
    // Route::get('/courses', [CourseController::class, 'index']);
    // Route::get('/courses/{id}', [CourseController::class, 'show']);
    // Route::post('/courses', [CourseController::class, 'store']);
    // Route::put('/courses/{id}', [CourseController::class, 'update']);
    // Route::delete('/courses/{id}', [CourseController::class, 'destroy']);
   Route::apiResource('courses', CourseController::class);

    // 🔹 Quiz
    // Route::get('/quizzes', [QuizController::class, 'index']);
    // Route::post('/quizzes', [QuizController::class, 'store']);
    // Route::get('/quizzes/{id}', [QuizController::class, 'show']);
    // Route::put('/quizzes/{id}', [QuizController::class, 'update']);
    // Route::delete('/quizzes/{id}', [QuizController::class, 'destroy']);
    // Routes standards pour les quizzes
    Route::apiResource('quizzes', QuizzesController::class);

    // Route supplémentaire pour récupérer les quizzes par cours
    Route::get('/courses/{courseId}/quizzes', [QuizzesController::class, 'getByCourse']);

    // 🔹 Paiement
    Route::get('/payments', [PaymentController::class, 'index']);
    Route::post('/payments', [PaymentController::class, 'store']);

    // 🔹 Tableau de bord
    Route::get('/dashboard', [DashboardController::class, 'index']);
});
