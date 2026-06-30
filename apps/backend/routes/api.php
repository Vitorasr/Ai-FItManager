<?php

use App\Http\Controllers\Api\HealthController;
use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\MetricsController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\PlanController;
use App\Http\Controllers\Api\StudentController;
use Illuminate\Support\Facades\Route;

Route::get('/health', HealthController::class);
Route::get('/metrics/company', [MetricsController::class, 'company']);

Route::get('/leads', [LeadController::class, 'index']);
Route::post('/leads', [LeadController::class, 'store']);
Route::get('/students', [StudentController::class, 'index']);
Route::get('/plans', [PlanController::class, 'index']);
Route::get('/payments', [PaymentController::class, 'index']);

