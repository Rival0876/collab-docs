<?php

namespace App\Policies;

use App\Models\Document;
use App\Models\User;

class DocumentPolicy
{
    public function view(User $user, Document $document): bool
    {
        // Sementara: owner saja yang bisa lihat
        // Nanti bisa ditambah logic sharing/collaboration
        return $document->user_id === $user->id;
    }

    public function update(User $user, Document $document): bool
    {
        return $document->user_id === $user->id;
    }
}