<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->date('start_date');
            $table->date('due_date');
            $table->date('end_date')->nullable();
            $table->date('deadline')->nullable();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null'); // Utilisateur actuel
            $table->foreignId('priority_id')->nullable()->constrained('priorities')->onDelete('set null'); // Priorité actuelle
            $table->foreignId('status_id')->nullable()->constrained('statuses')->onDelete('set null'); // Statut actuel

            $table->foreignId('activity_id')->constrained()->onDelete('cascade');
            $table->timestamps();
   
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
