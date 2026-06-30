<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Lead::query()->latest()->limit(100)->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'academy_id' => ['required', 'integer', 'exists:academies,id'],
            'name' => ['required', 'string', 'max:255'],
            'age' => ['nullable', 'integer', 'min:1', 'max:120'],
            'phone' => ['required', 'string', 'max:50'],
            'source' => ['nullable', 'string', 'max:80'],
            'status' => ['nullable', 'string', 'max:80'],
            'main_goal' => ['nullable', 'string'],
            'interest_reason' => ['nullable', 'string'],
            'previous_experience' => ['nullable', 'string'],
            'physical_limitation' => ['nullable', 'string'],
            'availability' => ['nullable', 'string'],
            'expectation' => ['nullable', 'string'],
            'questions' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ]);

        $lead = Lead::query()->create([
            ...$data,
            'status' => $data['status'] ?? 'NEW',
        ]);

        return response()->json(['data' => $lead], 201);
    }
}

