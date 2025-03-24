@component('mail::message')

{{-- Logo aligné à gauche  http://localhost:8080/preview-email--}}
<div style="display: flex; align-items: center; margin-bottom: 20px;">
    <img src="{{ asset('storage/logo.png') }}" width="100" alt="Djezzy" style="margin-right: 10px;">
    <span style="font-size: 20px; font-weight: bold; color: #343a40;">Planit Djezzy</span>
</div>

# {{ $data['title'] }}

Dear **{{ $data['recipient_name'] }},**

We are pleased to inform you that a new activity has been scheduled in your service.

**Activity Title:** {{ $data['activity_title'] }}  
**Type:** {{ $data['activity_type'] }}  
**Start Date:** {{ $data['start_date'] }}

Please review the details and take the necessary actions.

@component('mail::button', ['url' => $data['url'], 'color' => 'red'])
View Details
@endcomponent

Best Regards,  
**Djezzy Team**

@endcomponent
