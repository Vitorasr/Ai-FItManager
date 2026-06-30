<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\CompanyMetricsService;
use Illuminate\Http\JsonResponse;

class MetricsController extends Controller
{
    public function __construct(private readonly CompanyMetricsService $metrics)
    {
    }

    public function company(): JsonResponse
    {
        return response()->json($this->metrics->company());
    }
}

