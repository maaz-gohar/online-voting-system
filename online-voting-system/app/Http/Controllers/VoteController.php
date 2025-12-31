<?php

namespace App\Http\Controllers;

use App\Models\Vote;
use App\Models\Candidate;
use Illuminate\Http\Request;

class VoteController extends Controller
{
    public function index()
    {
        return Candidate::all();
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        if (Vote::where('user_id', $user->id)->exists()) {
            return response()->json(['message' => 'You already voted'], 403);
        }

        Vote::create([
            'user_id' => $user->id,
            'candidate_id' => $request->candidate_id
        ]);

        return response()->json(['message' => 'Vote cast successfully']);
    }
}
