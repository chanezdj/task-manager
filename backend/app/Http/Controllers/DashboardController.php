<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Weight;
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
        $serviceId = $request->input('service_id');
    
        $data = Activity::selectRaw('EXTRACT(MONTH FROM start_date) as month, COUNT(*) as total')
            ->whereHas('typeActivity', function ($q) {
                $q->where('name', 'SR');
            })
            ->whereYear('start_date', $year)
            ->when($serviceId, fn($q) => $q->where('service_id', $serviceId))

            ->groupByRaw('EXTRACT(MONTH FROM start_date)')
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
        $serviceId=$request->input('service_id');
        $data = Activity::selectRaw('weight_id, COUNT(*) as total, SUM(mandays) as total_mandays')
            ->whereHas('typeActivity', function ($q) {
                $q->where('name', 'SR');
            })
            ->whereYear('start_date', $year)
            ->when($serviceId, fn($q) => $q->where('service_id', $serviceId))
            ->groupBy('weight_id')
            ->with('weight') // pour récupérer les noms dans le frontend
            ->get()
            ->map(function ($item) {
                return [
                    'label' => optional($item->weight)->name ?? 'Unknown',
                    'total' => $item->total,
                    'total_mandays' => $item->total_mandays, 
                    'color' => optional($item->weight)->color ?? '#d1d5db',
                ];
            });

        return response()->json($data);
    }



    public function srByStatus(Request $request)
    {
        $year =$request->input('year',now()->year);
        $serviceId=$request->input('service_id');
        $data=Activity::selectRaw('status_id ,COUNT(*) as total')
        ->whereHas('typeActivity',function($q){
            $q->where('name','SR');
        })
        ->whereYear('start_date', $year)
        ->when($serviceId, fn($q) => $q->where('service_id', $serviceId))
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
        $serviceId=$request->input('service_id');

        // SRs avec canal
        $withChannel = DB::table('activities')
            ->join('tasks', 'activities.id', '=', 'tasks.activity_id')
            ->join('channel_task', 'tasks.id', '=', 'channel_task.task_id')
            ->join('channels', 'channel_task.channel_id', '=', 'channels.id')
            ->join('type_activities', 'activities.type_activity_id', '=', 'type_activities.id')
            ->where('type_activities.name', 'SR')
            ->whereYear('activities.start_date', $year)
            ->select('channels.name as channel', DB::raw('COUNT(DISTINCT tasks.id) as total'))
            ->groupBy('channels.name');

        // SRs sans canal
        $withoutChannel = DB::table('activities')
            ->join('type_activities', 'activities.type_activity_id', '=', 'type_activities.id')
            ->leftJoin('tasks', 'activities.id', '=', 'tasks.activity_id')
            ->leftJoin('channel_task', 'tasks.id', '=', 'channel_task.task_id')
            ->where('type_activities.name', 'SR')
            ->whereYear('activities.start_date', $year)
            ->whereNull('channel_task.channel_id')
            ->select(DB::raw("'without' as channel"), DB::raw('COUNT(DISTINCT activities.id) as total'));


            if ($serviceId) {
                $withChannel->where('activities.service_id', $serviceId);
                $withoutChannel->where('activities.service_id', $serviceId);
            }
            
        // Union des deux requêtes
        $data = $withChannel->unionAll($withoutChannel)->get();

        return response()->json($data);
    }
    /**
     * 3. by year  — via projects 
     */
    public function projectsByYear(Request $request)
    {
        $year = $request->input('year'); // si pas fourni, retourne tous
        $serviceId=$request->input('service_id');

        $query = Activity::select('title', 'start_date', 'due_date', 'end_date', 'launch_date', 'status_id')
            ->whereHas('typeActivity', function ($q) {
                $q->where('name', 'project');
            })
            ->with('status')
            ->whereYear('start_date', $year)
            ->when($serviceId, fn($q) => $q->where('service_id', $serviceId));
      

        $projects = $query
            ->orderBy('start_date')
            ->get()
            ->map(function ($item) {

            

                return [
                    'id' => $item->id,
                    'name' => $item->title,
                    'start' => $item->start_date,
                    'due_date' => $item->due_date,
                    'end_date' => $item->end_date,
                    'launch_date' => $item->launch_date,
                    'status' => $item->status->name, // Récupère le `name` du status
                    'color'=>$item->status->color,
                    'year' => Carbon::parse($item->start_date)->format('Y'),
                ];
            });

        return response()->json($projects);
    }

    public function activitiesByTypeAndWeight(Request $request)
    {
        // Récupère l'année à partir de la requête ou utilise l'année actuelle si non spécifiée
        $year = $request->input('year', now()->year);

        // Récupère l'ID de l'utilisateur à partir de la requête, si présent
        $userId = $request->input('user_id');

        $serviceId=$request->input('service_id');
        // Récupérer tous les poids existants
        $weights = Weight::all()->keyBy('name'); // On garde toutes les infos de poids, clé = name


        // Exécution de la requête pour récupérer les activités
        $activities = Activity::selectRaw("
                CASE
                    WHEN ta.name = 'SR' THEN 'SR'
                    WHEN ta.name = 'project' THEN 'PROJECT'
                    ELSE 'OTHERS'
                END AS type_group,
                weights.name as weight,
                COUNT(DISTINCT activities.id) as total
            ")
            ->join('type_activities as ta', 'activities.type_activity_id', '=', 'ta.id')
            ->join('weights', 'activities.weight_id', '=', 'weights.id')
            ->join('tasks', 'activities.id', '=', 'tasks.activity_id')
           ->whereYear('activities.start_date', $year)
           ->when($serviceId, fn($q) => $q->where('service_id', $serviceId)) // Filtrage par année
            ->when($userId, function ($query) use ($userId) {
                $query->where('tasks.user_id', $userId); // Filtrage par utilisateur si user_id est présent
            })
            ->groupBy('type_group', 'weights.name') // Groupement par type et poids
            ->get()
            ->groupBy('type_group'); // Groupement final par type (SR, PROJECT, OTHERS)

        // Structurer les données pour chaque type (SR, project, others) et chaque poids
        $formattedActivities = [
            'SR' => $activities->get('SR', collect())->groupBy('weight'),
            'PROJECT' => $activities->get('PROJECT', collect())->groupBy('weight'),
            'OTHERS' => $activities->get('OTHERS', collect())->groupBy('weight'),
        ];

        // Formater les résultats pour chaque poids et renvoyer sous forme JSON
        $finalResults = [
            'SR' => $this->formatWeights($formattedActivities['SR'], $weights),
            'PROJECT' => $this->formatWeights($formattedActivities['PROJECT'], $weights),
            'OTHERS' => $this->formatWeights($formattedActivities['OTHERS'], $weights),
        ];

        return response()->json($finalResults);
    }

    /**
     * Format les données pour chaque poids dynamique (tous les poids existants)
     */
    private function formatWeights($activities, $weights)
    {
        // Initialiser un tableau vide pour les résultats
        $formatted = [];

        // Parcourir tous les poids existants
        foreach ($weights as  $weightName => $weight) {
            $formatted[] = [
                'name' => $weightName,
                'total' => $activities->get($weightName, collect())->sum('total'),
                'color' => $weight->color,

            ];
        }

        return $formatted;
    }






}


