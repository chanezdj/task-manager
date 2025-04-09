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
    Schema::table('priorities', function (Blueprint $table) {
        $table->string('color')->default('yellow')->after('name');
        $table->integer('from')->default(0)->after('color');
        $table->integer('to')->default(0)->after('from');
    });
}

public function down(): void
{
    Schema::table('priorities', function (Blueprint $table) {
        $table->dropColumn(['color', 'from', 'to']);
    });
}

};
