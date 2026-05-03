<?php

namespace App\Http\Controllers\Api\Client;

use App\Http\Controllers\Controller;
use App\Models\Facture;
use Illuminate\Http\Request;

class ClientFactureController extends Controller
{
    public function index(Request $request)
    {
        // $user = $request->user();
        // Return only the factures for the user's linked client profile
        // For simplicity right now, returning all or filtering by client_id if available
        // $factures = Facture::where('client_id', $user->client_id)->get();
        return response()->json(Facture::with('lignes')->get());
    }

    public function show(Facture $facture)
    {
        return response()->json($facture->load('lignes'));
    }
}
