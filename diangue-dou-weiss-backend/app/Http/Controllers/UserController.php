<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

// class UserController extends Controller
// {
//     // ✅ Lister tous les utilisateurs avec pagination
//     public function index(Request $request)
//     {
//         $perPage = $request->get('per_page', 10); // nombre d’éléments par page (défaut 10)
//         $search = $request->get('search');

//         $query = User::query();

//         // Filtrage par nom ou téléphone
//         if ($search) {
//             $query->where('nom', 'like', "%$search%")
//                   ->orWhere('telephone', 'like', "%$search%");
//         }

//         $users = $query->orderBy('created_at', 'desc')->paginate($perPage);

//         return response()->json($users);
//     }

//     // ✅ Afficher un utilisateur spécifique
//     public function show($id)
//     {
//         $user = User::find($id);
//         if (!$user) {
//             return response()->json(['message' => 'Utilisateur non trouvé'], 404);
//         }
//         return response()->json($user);
//     }

//     // ✅ Modifier un utilisateur
//     public function update(Request $request, $id)
//     {
//         $user = User::find($id);
//         if (!$user) {
//             return response()->json(['message' => 'Utilisateur non trouvé'], 404);
//         }

//         $validatedData = $request->validate([
//             'nom' => 'string|max:255',
//             'telephone' => 'string|max:20',
//             'role' => 'in:user,admin',
//             'mot_de_passe' => 'nullable|string|min:6',
//         ]);

//         $user->nom = $validatedData['nom'] ?? $user->nom;
//         $user->telephone = $validatedData['telephone'] ?? $user->telephone;
//         $user->role = $validatedData['role'] ?? $user->role;

//         if (isset($validatedData['mot_de_passe'])) {
//             $user->password = Hash::make($validatedData['mot_de_passe']);
//         }

//         $user->save();

//         return response()->json(['message' => 'Utilisateur mis à jour avec succès', 'user' => $user]);
//     }

//     // ✅ Supprimer un utilisateur
//     public function destroy($id)
//     {
//         $user = User::find($id);
//         if (!$user) {
//             return response()->json(['message' => 'Utilisateur non trouvé'], 404);
//         }

//         $user->delete();
//         return response()->json(['message' => 'Utilisateur supprimé avec succès']);
//     }
// }


class UserController extends Controller
{
    // Récupérer tous les utilisateurs avec pagination + recherche
    public function index(Request $request)
    {
        $query = User::query();

        // Filtrer par nom ou téléphone si recherche
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where('nom', 'LIKE', "%{$search}%")
                  ->orWhere('telephone', 'LIKE', "%{$search}%");
        }

        // Pagination (10 utilisateurs par page)
        $users = $query->orderBy('created_at', 'desc')->paginate(10);

        return response()->json($users);
    }

    // ajouter un nouvel utilisateur
        public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'telephone' => 'required|string|unique:users,telephone',
            'role' => 'required|in:admin,user',
            'mot_de_passe' => 'required|string|min:6',
        ]);

        $user = User::create([
            'nom' => $validated['nom'],
            'telephone' => $validated['telephone'],
            'role' => $validated['role'],
            'password' => Hash::make($validated['mot_de_passe']),
        ]);

        return response()->json($user, 201);
    }


    // Supprimer un utilisateur
    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json(['message' => 'Utilisateur supprimé avec succès !']);
    }

    // Mettre à jour un utilisateur
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $user->update($request->only(['nom', 'telephone', 'role']));

        return response()->json(['message' => 'Utilisateur mis à jour avec succès !']);
    }
}
