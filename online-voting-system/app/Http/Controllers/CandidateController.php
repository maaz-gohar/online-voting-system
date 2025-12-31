<?php

namespace App\Http\Controllers;

use App\Models\Candidate;
use Illuminate\Http\Request;

class CandidateController extends Controller
{
    public function index()
    {
        return Candidate::all();
    }

    public function store(Request $request)
    {
        return Candidate::create($request->all());
    }

    public function show(Candidate $candidate)
    {
        return $candidate;
    }

    public function update(Request $request, Candidate $candidate)
    {
        $candidate->update($request->all());
        return $candidate;
    }

    public function destroy(Candidate $candidate)
    {
        $candidate->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
