 <?php
 use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

Route::prefix('dashboard')->group(function () {
    Route::get('/sr-by-month', [DashboardController::class, 'srByMonth']);
    Route::get('/sr-by-weight', [DashboardController::class, 'srByWeight']);
    Route::get('/sr-by-channel', [DashboardController::class, 'srByChannel']);
    Route::get('/sr-by-status', [DashboardController::class, 'srByStatus']);
});

