<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Devis;
use App\Models\Facture;
use App\Models\Produit;

class DashboardController extends Controller
{
    public function stats()
    {
        return response()->json([
            'clients_count' => Client::count(),
            'produits_count' => Produit::count(),
            'factures_count' => Facture::count(),
            'devis_count' => Devis::count(),
        ]);
    }
}
