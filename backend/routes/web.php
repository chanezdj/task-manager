<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

use App\Notifications\GenericNotification;
use App\Models\User;

Route::get('/preview-email', function () {
    $user = User::first(); // Assurez-vous qu'un utilisateur existe en BDD

    if (!$user) {
        return "Aucun utilisateur trouvé. Ajoutez un utilisateur en base de données.";
    }

    $notification = new GenericNotification([
        'title' => 'New Activity Announcement',
        'recipient_name' => $user->firstname ?? 'User',
        'activity_title' => 'Team Meeting',
        'activity_type' => 'Discussion',
        'start_date' => now()->format('Y-m-d'),
        'url' => url('/activities/1'),
        'subject' => 'Important: New Activity Notification',
        'message' => 'A new team meeting has been scheduled. Please review the details.',
    ]);

    // 🔹 Retourne la vue de l'email au format HTML pour prévisualisation
    return $notification->toMail($user)->render();
});
