<?php 

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Support\Facades\Log;
class GenericNotification extends Notification 
{
    use Queueable;

    private $data;

    /**
     * Create a new notification instance.
     */
    public function __construct($data)
    {
        $this->data = $data;
    }

    /**
     * Définir les canaux de notification (database + mail).
     */
    public function via($notifiable)
    {
        return ['database', 'mail'];
    }

    /**
     * Contenu de l'email.
     */
    public function toMail($notifiable)
    { Log::info("📧 Envoi de l'email à: {$notifiable->email}");
        return (new MailMessage)
       
        //->subject($this->data['subject'])
        //->greeting('Bonjour ' . $this->data['recipient_name']  ?? 'Utilisateur' . ',')
       // ->line($this->data['message']?? 'No message provided.')
       // ->action('Voir les détails', $this->data['url'] ?? url('/'))
        ->markdown('emails.notifications.generic', ['data' => $this->data]);
    }

    /**
     * Contenu de la notification en base de données.
     */
    public function toDatabase($notifiable)
    {
        return [
            'title' => $this->data['title'],
            'message' => $this->data['message'],
            'url' => $this->data['url'],
            'created_at' => now(),
        ];
    }
}
