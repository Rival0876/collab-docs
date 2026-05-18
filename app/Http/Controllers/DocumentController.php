<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\DocumentVersion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate; // 1. Tambah Import ini

class DocumentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
        ]);

        // Buat dokumen baru
        $document = auth()->user()->documents()->create([
            'title' => $request->title,
            'yjs_state' => null, 
        ]);

        // Buat versi awal (Initial Version)
        DocumentVersion::create([
            'document_id' => $document->id,
            'user_id' => auth()->id(),
            'yjs_state' => null,
            'label' => 'Initial Version',
        ]);

        return redirect()->route('documents.edit', $document);
    }

    public function edit(Document $document)
    {
        // 2. Aktifkan Authorization dengan Gate
        // Ini memastikan hanya pemilik dokumen yang bisa membuka halaman edit
        Gate::authorize('view', $document);

        $versions = $document->versions()->paginate(10);
        
        return view('documents.edit', compact('document', 'versions'));
    }
}