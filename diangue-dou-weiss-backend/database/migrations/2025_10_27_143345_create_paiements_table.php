<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('paiements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->decimal('montant', 10, 2);
            $table->enum('methode', ['wave', 'orange']);
            $table->enum('statut', ['pending', 'success', 'failed'])->default('pending');
            $table->string('reference')->unique();
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('paiements');
    }
};
