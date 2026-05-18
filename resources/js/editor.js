import { HocuspocusProvider } from '@hocuspocus/provider';
import * as Y from 'yjs';
import { ySyncPlugin, yCursorPlugin, yUndoPlugin, undo, redo } from 'y-prosemirror';
import { EditorState } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';
import { Schema } from 'prosemirror-model';
import { schema as basicSchema } from 'prosemirror-schema-basic';
import { addListNodes } from 'prosemirror-schema-list';
import { history } from 'prosemirror-history';
import { keymap } from 'prosemirror-keymap';
import '../css/prosemirror.css';

// ============================================
// PENTING: Pastikan hanya jalan sekali
// ============================================
if (!window.editorInitialized) {
    window.editorInitialized = true;
    
    // Tunggu DOM siap
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEditor);
    } else {
        initEditor();
    }
} else {
    console.log('⚠️ Editor already initialized, skipping...');
}

function initEditor() {
    console.log('🔍 Initializing editor...');
    
    const container = document.getElementById('document-container');
    const editorElement = document.getElementById('editor');
    
    if (!container) {
        console.error('❌ document-container not found');
        return;
    }
    
    if (!editorElement) {
        console.error('❌ editor element not found');
        return;
    }
    
    console.log('✅ Elements found');
    
    // 1. Buat Schema
    const nodes = addListNodes(basicSchema.spec.nodes, 'paragraph block*', 'block');
    const marks = basicSchema.spec.marks;
    const extendedSchema = new Schema({ nodes, marks });
    
    // 2. Ambil Document ID
    const documentId = container.dataset.id || 'default';
    console.log(`📄 Document ID: ${documentId}`);
    
    // 3. Buat Y.Doc
    const ydoc = new Y.Doc();
    
    // 4. Buat Provider
    const provider = new HocuspocusProvider({
        url: 'ws://127.0.0.1:1234',
        name: `document-${documentId}`,
        document: ydoc,
        
        onConnect: () => {
            console.log('✅ Connected to Hocuspocus server');
        },
        
        onDisconnect: () => {
            console.log('❌ Disconnected from server');
        },
        
        onStatus: ({ status }) => {
            console.log('📡 Status:', status);
        },
        
        onSynced: () => {
            console.log('🔄 Document synced');
        },
        
        onError: ({ error }) => {
            console.error('💥 Provider error:', error);
        }
    });
    
    // 5. Buat Editor View
    const view = new EditorView(editorElement, {
        state: EditorState.create({
            schema: extendedSchema,
            plugins: [
                ySyncPlugin(provider.document.getXmlFragment('default')),
                yCursorPlugin(provider.awareness),
                yUndoPlugin(),
                history(),
                keymap({
                    'Mod-z': undo,
                    'Mod-y': redo,
                    'Mod-Shift-z': redo
                })
            ]
        })
    });
    
    console.log('✅ Editor initialized');
    
    // Fokus editor
    setTimeout(() => {
        view.focus();
        console.log('🎯 Editor focused');
    }, 100);
    
    // Simpan ke window
    window.editor = view;
    window.provider = provider;
    
    // Cleanup
    window.addEventListener('beforeunload', () => {
        console.log('👋 Cleaning up...');
        provider.destroy();
    });
}