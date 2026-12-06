<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\Admin\ContentController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'index'])->name('home');
Route::post('/contact', [ContactMessageController::class, 'store'])->middleware('throttle:5,1')->name('contact.store');

Route::middleware('guest')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AuthController::class, 'create'])->name('login');
    Route::post('/login', [AuthController::class, 'store'])->middleware('throttle:5,1')->name('login.store');
});

Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::post('/logout', [AuthController::class, 'destroy'])->name('logout');
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::put('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::get('/messages', [AdminContactMessageController::class, 'index'])->name('messages.index');
    Route::delete('/messages/{message}', [AdminContactMessageController::class, 'destroy'])->name('messages.destroy');

    Route::get('/content/{resource}', [ContentController::class, 'index'])->name('content.index');
    Route::get('/content/{resource}/create', [ContentController::class, 'create'])->name('content.create');
    Route::post('/content/{resource}', [ContentController::class, 'store'])->name('content.store');
    Route::get('/content/{resource}/{id}/edit', [ContentController::class, 'edit'])->whereNumber('id')->name('content.edit');
    Route::put('/content/{resource}/{id}', [ContentController::class, 'update'])->whereNumber('id')->name('content.update');
    Route::delete('/content/{resource}/{id}', [ContentController::class, 'destroy'])->whereNumber('id')->name('content.destroy');
});
