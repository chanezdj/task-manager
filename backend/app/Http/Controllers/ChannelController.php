<?php

namespace App\Http\Controllers;

use App\Models\Channel;
use Illuminate\Http\Request;

class ChannelController extends Controller
{
    public function index()
    {
        return response()->json(Channel::all()->paginate(5));
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|unique:channels']);
        $channel = Channel::create($request->only('name'));
        return response()->json($channel, 201);
    }

    public function show(Channel $channel)
    {
        return response()->json($channel);
    }

    public function update(Request $request, Channel $channel)
    {
        $request->validate(['name' => 'required|string|unique:channels,name,' . $channel->id]);
        $channel->update($request->only('name'));
        return response()->json($channel);
    }

    public function destroy(Channel $channel)
    {
        $channel->delete();
        return response()->json(['message' => 'Channel deleted']);
    }
}
