<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Produit;
use Illuminate\Http\Request;

class ProduitController extends Controller
{
    public function index()
    {
        return response()->json(Produit::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'description' => 'nullable|string',
            'unite' => 'nullable|string',
            'prix_unitaire' => 'required|numeric',
            'tva_taux' => 'required|numeric',
        ]);

        $produit = Produit::create($validated);
        return response()->json($produit, 201);
    }

    public function show(Produit $produit)
    {
        return response()->json($produit);
    }

    public function update(Request $request, Produit $produit)
    {
        $validated = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'unite' => 'nullable|string',
            'prix_unitaire' => 'sometimes|required|numeric',
            'tva_taux' => 'sometimes|required|numeric',
        ]);

        $produit->update($validated);
        return response()->json($produit);
    }

    public function destroy(Produit $produit)
    {
        $produit->delete();
        return response()->json(['message' => 'Produit supprimé']);
    }
}
