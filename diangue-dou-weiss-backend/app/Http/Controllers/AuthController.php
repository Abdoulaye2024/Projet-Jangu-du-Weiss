<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required',
            'telephone' => 'required|unique:users',
            'mot_de_passe' => 'required|min:6', // Gardez mot_de_passe pour la validation
            'role' => 'required|in:admin,user',
        ]);

        // Créez l'utilisateur avec le bon nom de colonne
        $user = User::create([
            'nom' => $validated['nom'],
            'telephone' => $validated['telephone'],
            'password' => Hash::make($validated['mot_de_passe']), // CHANGEZ ICI
            'role' => $validated['role'],
        ]);

        return response()->json($user, 201);
    }

    public function login(Request $request)
    {
        $user = User::where('telephone', $request->telephone)->first();

        if (!$user || !Hash::check($request->mot_de_passe, $user->password)) { // CHANGEZ ICI
            return response()->json(['message' => 'Identifiants invalides'], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json(['user' => $user, 'token' => $token]);
    }
}