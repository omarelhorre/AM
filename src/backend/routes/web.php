<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/api/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'laravel-backend',
        'database' => config('database.default'),
        'time' => now()->toIso8601String(),
    ]);
});
