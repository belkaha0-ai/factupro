<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Devis;
use App\Models\LigneDevis;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class DevisController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(Devis::with('client', 'lignes')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'date_emission' => 'required|date',
            'date_echeance' => 'required|date',
            'remise' => 'nullable|numeric',
            'lignes' => 'required|array|min:1',
            'lignes.*.description' => 'required|string',
            'lignes.*.quantite' => 'required|numeric|min:1',
            'lignes.*.prix_unitaire' => 'required|numeric|min:0',
            'lignes.*.tva_taux' => 'required|numeric|min:0',
        ]);

        $devis = Devis::create([
            'client_id' => $validated['client_id'],
            'numero' => 'DEV-' . strtoupper(Str::random(8)),
            'date_emission' => $validated['date_emission'],
            'date_echeance' => $validated['date_echeance'],
            'remise' => $validated['remise'] ?? 0,
            'statut' => 'brouillon',
        ]);

        foreach ($validated['lignes'] as $ligne) {
            LigneDevis::create([
                'devis_id' => $devis->id,
                'description' => $ligne['description'],
                'quantite' => $ligne['quantite'],
                'prix_unitaire' => $ligne['prix_unitaire'],
                'tva_taux' => $ligne['tva_taux'],
            ]);
        }

        return response()->json($devis->load('client', 'lignes'), 201);
    }

    public function show(Devis $devis)
    {
        return response()->json($devis->load('client', 'lignes'));
    }

    public function update(Request $request, Devis $devis)
    {
        $validated = $request->validate([
            'statut' => 'sometimes|required|string',
            'remise' => 'sometimes|numeric'
        ]);

        $devis->update($validated);
        return response()->json($devis->load('client', 'lignes'));
    }

    public function destroy(Devis $devis)
    {
        $devis->delete();
        return response()->json(['message' => 'Devis supprimé']);
    }

    public function convertir(Devis $devis)
    {
        // Simple logic for conversion response (needs Facture integration in reality)
        $devis->update(['statut' => 'accepté']);
        return response()->json(['message' => 'Devis converti', 'devis' => $devis]);
    }
}
