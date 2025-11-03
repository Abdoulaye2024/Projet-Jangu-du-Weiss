<?php

namespace App\Http\Controllers;

use App\Models\Paiement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PaiementController extends Controller
{
    public function wave(Request $request)
    {
        $request->validate(['montant' => 'required|numeric']);
        $paiement = Paiement::create([
            'user_id' => $request->user()->id,
            'montant' => $request->montant,
            'methode' => 'wave',
            'statut' => 'success',
            'reference' => Str::uuid(),
        ]);
        return response()->json(['message' => 'Paiement Wave réussi', 'paiement' => $paiement]);
    }

    public function orange(Request $request)
    {
        $request->validate(['montant' => 'required|numeric']);
        $paiement = Paiement::create([
            'user_id' => $request->user()->id,
            'montant' => $request->montant,
            'methode' => 'orange',
            'statut' => 'success',
            'reference' => Str::uuid(),
        ]);
        return response()->json(['message' => 'Paiement Orange Money réussi', 'paiement' => $paiement]);
    }
}
