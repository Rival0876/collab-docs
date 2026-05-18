<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Document extends Model
{
    protected $fillable = ['title', 'yjs_state', 'user_id', 'last_edited_at'];

    protected $casts = [
    //'yjs_state' => 'array',  // Ganti 'binary' jadi 'array'
    'last_edited_at' => 'datetime',
];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function versions(): HasMany
    {
        return $this->hasMany(DocumentVersion::class)->orderByDesc('created_at');
    }

    // Helper untuk simpan state Yjs
    public function saveYjsState(array $stateArray): void
    {
        $this->update([
            'yjs_state' => json_encode($stateArray),
            'last_edited_at' => now(),
        ]);
    }
}