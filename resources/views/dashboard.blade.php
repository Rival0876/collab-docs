<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 leading-tight">
            {{ __('My Documents') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-6">
            <div class="mb-6">
                <form action="{{ route('documents.store') }}" method="POST">
                    @csrf
                    <div class="flex gap-2">
                        <input type="text" name="title" placeholder="Document Title" 
                               class="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required>
                        <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                            Create New
                        </button>
                    </div>
                </form>
            </div>

            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6">
                    @forelse($documents as $doc)
                        <div class="border-b py-4 flex justify-between items-center">
                            <div>
                                <h3 class="text-lg font-semibold">{{ $doc->title }}</h3>
                                <p class="text-sm text-gray-500">Last edited: {{ $doc->last_edited_at?->diffForHumans() ?? 'Never' }}</p>
                            </div>
                            <a href="{{ route('documents.edit', $doc) }}" 
                               class="text-indigo-600 hover:text-indigo-900 font-medium">
                                Open →
                            </a>
                        </div>
                    @empty
                        <p class="text-gray-500">No documents yet. Create one above!</p>
                    @endforelse
                </div>
            </div>
        </div>
    </div>
</x-app-layout>