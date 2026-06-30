<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('academy_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->unsignedSmallInteger('age')->nullable();
            $table->string('phone');
            $table->string('source')->nullable();
            $table->string('status')->default('NEW')->index();
            $table->text('main_goal')->nullable();
            $table->text('interest_reason')->nullable();
            $table->text('previous_experience')->nullable();
            $table->text('physical_limitation')->nullable();
            $table->text('availability')->nullable();
            $table->text('expectation')->nullable();
            $table->text('questions')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};

