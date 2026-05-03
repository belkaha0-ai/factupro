<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('devis', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('client_id');
            $table->string('numero')->unique();
            $table->date('date_emission');
            $table->date('date_echeance');
            $table->decimal('remise', 10, 2)->default(0);
            $table->string('statut')->default('brouillon'); // brouillon, envoyé, accepté, refusé
            $table->timestamps();

            $table->foreign('client_id')->references('id')->on('clients')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('devis');
    }
};
