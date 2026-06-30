<?php

namespace Tests\Feature;

use Tests\TestCase;

class HealthTest extends TestCase
{
    public function test_api_health_returns_service_status(): void
    {
        $response = $this->getJson('/api/health');

        $response->assertOk()->assertExactJson([
            'ok' => true,
            'service' => 'fitmanager-backend',
        ]);
    }
}

