<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Facture;
use App\Models\LigneFacture;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class FactureController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(Facture::with('client', 'lignes')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'date_emission' => 'required|date',
            'date_echeance' => 'required|date',
            'remise' => 'nullable|numeric',
            'notes' => 'nullable|string',
            'lignes' => 'required|array|min:1',
            'lignes.*.description' => 'required|string',
            'lignes.*.quantite' => 'required|numeric|min:1',
            'lignes.*.prix_unitaire' => 'required|numeric|min:0',
            'lignes.*.tva_taux' => 'required|numeric|min:0',
        ]);

        $facture = Facture::create([
            'client_id' => $validated['client_id'],
            'numero' => 'FAC-' . strtoupper(Str::random(8)),
            'date_emission' => $validated['date_emission'],
            'date_echeance' => $validated['date_echeance'],
            'remise' => $validated['remise'] ?? 0,
            'statut' => 'brouillon',
        ]);

        foreach ($validated['lignes'] as $ligne) {
            LigneFacture::create([
                'facture_id' => $facture->id,
                'description' => $ligne['description'],
                'quantite' => $ligne['quantite'],
                'prix_unitaire' => $ligne['prix_unitaire'],
                'tva_taux' => $ligne['tva_taux'],
            ]);
        }

        return response()->json($facture->load('client', 'lignes'), 201);
    }

    public function show(Facture $facture)
    {
        return response()->json($facture->load('client', 'lignes'));
    }

    public function update(Request $request, Facture $facture)
    {
        $validated = $request->validate([
            'statut' => 'sometimes|required|string',
            'remise' => 'sometimes|numeric'
        ]);

        $facture->update($validated);
        return response()->json($facture->load('client', 'lignes'));
    }

    public function destroy(Facture $facture)
    {
        $facture->delete();
        return response()->json(['message' => 'Facture supprimée']);
    }

    public function envoyer(Facture $facture)
    {
        $facture->update(['statut' => 'envoyé']);
        return response()->json(['message' => 'Facture envoyée', 'facture' => $facture]);
    }
}
