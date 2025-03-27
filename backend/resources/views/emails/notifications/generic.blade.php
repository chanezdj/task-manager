@component('mail::message')

{{-- Logo + App Name --}}
<div style="display: flex; align-items: center; margin-bottom: 20px;">
    <img src="{{ asset('storage/logo.png') }}" width="100" alt="Djezzy" style="margin-right: 10px;">
    <span style="font-size: 20px; font-weight: bold; color: #343a40;">Planit Djezzy</span>
</div>

# {{ $data['title'] }}

Dear **{{ $data['recipient_name'] }},**  

@if($data['title'] === '📌 Task Deadline Reminder')


The task **"{{ $data['task_title'] }}"** (linked to **{{ $data['activity_title'] ?? 'N/A' }}**, Type: **{{ $data['activity_type'] ?? 'N/A' }}**) is due **tomorrow** (**{{ $data['deadline'] }}**).  

Please make sure to complete it on time.

@elseif(isset($data['task_reassigned']) && $data['task_reassigned'])
📌 **Task Update Notification** 📌  

The task **"{{ $data['task_title'] }}"** (linked to **{{ $data['activity_title'] ?? 'N/A' }}**, Type: **{{ $data['activity_type'] ?? 'N/A' }}**) has been reassigned.  

@if($data['is_old_user'])
Unfortunately, this task has been removed from your assignments.  
@elseif ($data['is_new_user'])
It has now been assigned to you. Please check the details and take action.  
@endif

@elseif(isset($data['task_title']))
A new **task** has been assigned to you.  

**Task Title:** {{ $data['task_title'] }}  
**Related Activity:** {{ $data['activity_title'] ?? 'N/A' }}  
**Start Date:** {{ $data['start_date'] ?? 'Not specified' }}  
**Deadline:** {{ $data['deadline'] ?? 'Not specified' }}  

Please check the details and take action accordingly.  

@elseif(isset($data['activity_title']))
We are pleased to inform you that a new **activity** has been scheduled in your service.

**Activity Title:** {{ $data['activity_title'] }}  
**Type:** {{ $data['activity_type'] }}  
**Start Date:** {{ $data['start_date'] }}  

Please review the details and take the necessary actions.  
@endif

@component('mail::button', ['url' => $data['url'], 'color' => 'red'])
View Details
@endcomponent

Best Regards,  
**Djezzy Team**

@endcomponent
