<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index() {
        return Course::all();
    }

    public function store(Request $request) {
        $data = $request->validate([
            'titre' => 'required',
            'description' => 'nullable',
            'video_url' => 'required',
            'user_id' => 'required',
        ]);

        $course = Course::create($data);
        return response()->json($course);
    }

    public function show($id) {
        return Course::findOrFail($id);
    }

    public function update(Request $request, $id) {
        $course = Course::findOrFail($id);
        $course->update($request->all());
        return response()->json($course);
    }

    public function destroy($id) {
        Course::destroy($id);
        return response()->json(['message' => 'Cours supprimé']);
    }
}
