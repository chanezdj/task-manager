<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends Controller
{
    /**
     * 1. Activités de type SR par mois
     */
    public function srByMonth(Request $request)
    {
        $year = $request->input('year', now()->year);
    
        $data = Activity::selectRaw('EXTRACT(MONTH FROM launch_date) as month, COUNT(*) as total')
            ->whereHas('typeActivity', function ($q) {
                $q->where('name', 'SR');
            })
            ->whereYear('launch_date', $year)
            ->groupByRaw('EXTRACT(MONTH FROM launch_date)')
            ->orderBy('month')
            ->get();
    
        return response()->json($data);
    }
    

    /**
     * 2. Répartition des SRs par poids (weight: High / Medium / Low)
     */
    public function srByWeight(Request $request)
    {
        $year = $request->input('year', now()->year);
        $data = Activity::selectRaw('weight_id, COUNT(*) as total')
            ->whereHas('typeActivity', function ($q) {
                $q->where('name', 'SR');
            })
            ->whereYear('launch_date', $year)
            ->groupBy('weight_id')
            ->with('weight') // pour récupérer les noms dans le frontend
            ->get()
            ->map(function ($item) {
                return [
                    'label' => optional($item->weight)->name ?? 'Unknown',
                    'total' => $item->total,
                    'color' => optional($item->weight)->color ?? '#d1d5db',
                ];
            });

        return response()->json($data);
    }
    public function srByStatus(Request $request){
        $year =$request->input('year',now()->year);
        $data=Activity::selectRaw('status_id ,COUNT(*) as total')
        ->whereHas('typeActivity',function($q){
            $q->where('name','SR');
        })
        ->whereYear('start_date', $year)
        ->groupBy('status_id')
        ->with('status') // pour récupérer les noms dans le frontend
        ->get()
        ->map(function ($item) {
            return [
                'label' => optional($item->status)->name ?? 'Unknown',
                'total' => $item->total,
                'color' => optional($item->status)->color ?? '#d1d5db',
            ];
        });

    return response()->json($data);



    }

    /**
     * 3. SRs par canal (channels) — via tâches associées aux activités
     */
    public function srByChannel(Request $request)
{
    $year = $request->input('year', now()->year);

    // SRs avec canal
    $withChannel = DB::table('activities')
        ->join('tasks', 'activities.id', '=', 'tasks.activity_id')
        ->join('channel_task', 'tasks.id', '=', 'channel_task.task_id')
        ->join('channels', 'channel_task.channel_id', '=', 'channels.id')
        ->join('type_activities', 'activities.type_activity_id', '=', 'type_activities.id')
        ->where('type_activities.name', 'SR')
        ->whereYear('activities.launch_date', $year)
        ->select('channels.name as channel', DB::raw('COUNT(DISTINCT tasks.id) as total'))
        ->groupBy('channels.name');

    // SRs sans canal
    $withoutChannel = DB::table('activities')
        ->join('type_activities', 'activities.type_activity_id', '=', 'type_activities.id')
        ->leftJoin('tasks', 'activities.id', '=', 'tasks.activity_id')
        ->leftJoin('channel_task', 'tasks.id', '=', 'channel_task.task_id')
        ->where('type_activities.name', 'SR')
        ->whereYear('activities.launch_date', $year)
        ->whereNull('channel_task.channel_id')
        ->select(DB::raw("'without' as channel"), DB::raw('COUNT(DISTINCT activities.id) as total'));


    // Union des deux requêtes
    $data = $withChannel->unionAll($withoutChannel)->get();

    return response()->json($data);
}

}
