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
        Schema::table('tasks', function (Blueprint $table) {
            $table->dropColumn('deadline'); // Supprime la colonne deadline
            $table->integer('mandays')->nullable()->after('due_date'); // Ajoute la colonne mandays (durée en jours réels)
        });
    }

    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->date('deadline')->nullable(); // En cas de rollback
            $table->dropColumn('mandays'); // Supprime mandays
        });
    }
};
