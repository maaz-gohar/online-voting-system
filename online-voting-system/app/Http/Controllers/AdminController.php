<?php

namespace App\Http\Controllers;

use App\Models\Candidate;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json(['message' => 'Admin Dashboard']);
    }

    public function results()
    {
        return Candidate::withCount('votes')->get();
    }
}
