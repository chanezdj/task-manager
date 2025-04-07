<?php

namespace App\Http\Controllers;

use App\Models\Status;
use Illuminate\Http\Request;

class StatusController extends Controller
{
    public function index()
    {
        return response()->json(Status::all()->paginate(5));
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|unique:statuses']);
        $status = Status::create($request->only('name'));
        return response()->json($status, 201);
    }

    public function show(Status $status)
    {
        return response()->json($status);
    }

    public function update(Request $request, Status $status)
    {
        $request->validate(['name' => 'required|string|unique:statuses,name,' . $status->id]);
        $status->update($request->only('name'));
        return response()->json($status);
    }

    public function destroy(Status $status)
    {
        $status->delete();
        return response()->json(['message' => 'Status deleted']);
    }
}
