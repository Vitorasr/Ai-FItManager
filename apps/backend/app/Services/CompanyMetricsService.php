<?php

namespace App\Services;

use App\Models\Enrollment;
use App\Models\Expense;
use App\Models\Lead;
use App\Models\Payment;
use App\Models\Student;
use App\Models\TrialClass;
use Carbon\CarbonImmutable;

class CompanyMetricsService
{
    /**
     * @return array<string, mixed>
     */
    public function company(): array
    {
        $now = CarbonImmutable::now();
        $monthStart = $now->startOfMonth();
        $monthEnd = $now->endOfMonth();

        $activeAtStart = Student::query()
            ->where('started_at', '<', $monthStart)
            ->where(fn ($query) => $query->whereNull('cancelled_at')->orWhere('cancelled_at', '>=', $monthStart))
            ->count();

        $studentsTotal = Student::query()->count();
        $active = Student::query()->where('status', 'ACTIVE')->count();
        $inactive = Student::query()->where('status', '!=', 'ACTIVE')->count();
        $newThisMonth = Student::query()->whereBetween('started_at', [$monthStart, $monthEnd])->count();
        $cancelledThisMonth = Student::query()->whereBetween('cancelled_at', [$monthStart, $monthEnd])->count();

        $leads = Lead::query()->count();
        $trialClasses = TrialClass::query()->count();
        $enrollments = Enrollment::query()->count();

        $grossRevenue = (float) Payment::query()->sum('amount');
        $netRevenue = (float) Payment::query()->sum('net_amount');
        $accountsReceivable = (float) Payment::query()->whereIn('status', ['OPEN', 'OVERDUE'])->sum('net_amount');
        $overdueAmount = (float) Payment::query()->where('status', 'OVERDUE')->sum('net_amount');
        $expenses = (float) Expense::query()->sum('amount');
        $netProfit = $netRevenue - $expenses;

        return [
            'students' => [
                'total_enrolled' => $studentsTotal,
                'active' => $active,
                'inactive' => $inactive,
                'new_this_month' => $newThisMonth,
                'cancelled_this_month' => $cancelledThisMonth,
                'churn_rate' => $this->percentage($cancelledThisMonth, $activeAtStart),
            ],
            'commercial' => [
                'leads' => $leads,
                'trial_classes' => $trialClasses,
                'lead_to_trial_rate' => $this->percentage($trialClasses, $leads),
                'trial_to_enrollment_rate' => $this->percentage($enrollments, $trialClasses),
                'lead_to_enrollment_rate' => $this->percentage($enrollments, $leads),
            ],
            'financial' => [
                'gross_revenue' => $grossRevenue,
                'net_revenue' => $netRevenue,
                'mrr' => $netRevenue,
                'average_ticket' => $this->ratio($netRevenue, $active),
                'accounts_receivable' => $accountsReceivable,
                'overdue_amount' => $overdueAmount,
                'delinquency_rate' => $this->percentage($overdueAmount, $accountsReceivable),
                'expenses' => $expenses,
                'net_profit' => $netProfit,
                'ebitda' => $netProfit,
                'ebitda_margin' => $this->percentage($netProfit, $netRevenue),
                'roi' => 0,
            ],
        ];
    }

    private function percentage(float|int $value, float|int $total): float
    {
        if ((float) $total <= 0.0) {
            return 0.0;
        }

        return round(((float) $value / (float) $total) * 100, 2);
    }

    private function ratio(float|int $value, float|int $total): float
    {
        if ((float) $total <= 0.0) {
            return 0.0;
        }

        return round((float) $value / (float) $total, 2);
    }
}
