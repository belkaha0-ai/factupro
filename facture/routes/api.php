<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

// Auth Routes
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Admin Routes
Route::prefix('admin')->middleware('auth:sanctum')->group(function () {
    Route::apiResource('clients', \App\Http\Controllers\Api\Admin\ClientController::class);
    Route::apiResource('produits', \App\Http\Controllers\Api\Admin\ProduitController::class);
    
    Route::apiResource('factures', \App\Http\Controllers\Api\Admin\FactureController::class);
    Route::post('factures/{facture}/envoyer', [\App\Http\Controllers\Api\Admin\FactureController::class, 'envoyer']);
    
    Route::apiResource('devis', \App\Http\Controllers\Api\Admin\DevisController::class);
    Route::post('devis/{devis}/convertir', [\App\Http\Controllers\Api\Admin\DevisController::class, 'convertir']);
    
    Route::get('dashboard/stats', [\App\Http\Controllers\Api\Admin\DashboardController::class, 'stats']);
});

// Client Portal Routes
Route::prefix('client')->middleware('auth:sanctum')->group(function () {
    Route::get('mes-factures', [\App\Http\Controllers\Api\Client\ClientFactureController::class, 'index']);
    Route::get('mes-factures/{facture}', [\App\Http\Controllers\Api\Client\ClientFactureController::class, 'show']);
});
