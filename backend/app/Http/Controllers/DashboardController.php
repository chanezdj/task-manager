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
                ];
            });

        return response()->json($data);
    }

    /**
     * 3. SRs par canal (channels) — via tâches associées aux activités
     */
    public function srByChannel(Request $request )
    {
        $year= $request->input('year', now()->year);
        $data = DB::table('activities')
            ->join('tasks', 'activities.id', '=', 'tasks.activity_id')
            ->join('channel_task', 'tasks.id', '=', 'channel_task.task_id')
            ->join('channels', 'channel_task.channel_id', '=', 'channels.id')
            ->join('type_activities', 'activities.type_activity_id', '=', 'type_activities.id')
            ->where('type_activities.name', 'SR')
            ->whereYear('activities.launch_date', $year)
            ->select('channels.name as channel', DB::raw('COUNT(DISTINCT tasks.id) as total'))
            ->groupBy('channels.name')
            ->orderBy('total', 'desc')
            ->get();

        return response()->json($data);
    }
}
