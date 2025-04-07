<?php

namespace App\Http\Controllers;

use App\Models\Priority;
use Illuminate\Http\Request;

class PriorityController extends Controller
{
    public function index()
    {
        return response()->json(Priority::all()->paginate(5));
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|unique:priorities']);
        $priority = Priority::create($request->only('name'));
        return response()->json($priority, 201);
    }

    public function show(Priority $priority)
    {
        return response()->json($priority);
    }

    public function update(Request $request, Priority $priority)
    {
        $request->validate(['name' => 'required|string|unique:priorities,name,' . $priority->id]);
        $priority->update($request->only('name'));
        return response()->json($priority);
    }

    public function destroy(Priority $priority)
    {
        $priority->delete();
        return response()->json(['message' => 'Priority deleted']);
    }
}
