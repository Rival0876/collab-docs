<x-app-layout>
    <x-slot name="header">
        <div class="flex justify-between items-center">
            <h2 class="font-semibold text-xl text-gray-800 leading-tight">
                {{ $document->title }}
            </h2>
            <div class="text-sm text-gray-500 flex items-center gap-2">
                <span class="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Real-time Active
            </div>
        </div>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-6">
            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                
                <!-- Toolbar Sederhana -->
                <div class="mb-4 border-b pb-4 flex gap-2">
                    <button onclick="document.execCommand('bold')" class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 font-bold">B</button>
                    <button onclick="document.execCommand('italic')" class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 italic">I</button>
                    <button onclick="document.execCommand('underline')" class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 underline">U</button>
                </div>

                <!-- Area Editor -->
                <div id="document-container" data-id="{{ $document->id }}" class="min-h-[500px] focus:outline-none text-lg leading-relaxed">
                    <div id="editor" class="ProseMirror min-h-[400px] focus:outline-none p-4 border rounded"></div>
                </div>

            </div>
        </div>
    </div>

    <!-- Load Script Editor -->
    @vite(['resources/js/editor.js'])
</x-app-layout>