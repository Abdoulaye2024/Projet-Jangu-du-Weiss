<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('quiz', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->foreignId('cours_id')->constrained('cours')->onDelete('cascade');
            $table->json('questions');
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('quiz');
    }
};
