<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;


use App\Console\Commands\NotifyTaskDeadline;

use Illuminate\Support\Facades\Schedule;

Schedule::command('app:notify-task-deadline')->dailyAt('9:30');


Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');
