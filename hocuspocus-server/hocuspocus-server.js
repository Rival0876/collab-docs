require('dotenv').config();
const { Server } = require('@hocuspocus/server');
const mysql = require('mysql2/promise');
const Y = require('yjs');

// Helper functions
function uint8ArrayToBase64(uint8Array) {
    return Buffer.from(uint8Array).toString('base64');
}

function base64ToUint8Array(base64String) {
    return new Uint8Array(Buffer.from(base64String, 'base64'));
}

// Connection pool
let dbPool;

async function getDbConnection() {
    if (!dbPool) {
        dbPool = mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME,
            waitForConnections: true,
            connectionLimit: 5,
            queueLimit: 0
        });
    }
    return dbPool;
}

// Track loaded documents untuk mencegah spam
const loadedDocuments = new Map();
const DEBOUNCE_DELAY = 30000; // 30 detik

const server = new Server({
    port: process.env.PORT || 1234,
    name: 'collab-docs-server',
    
    // PENTING: Konfigurasi debounce
    debounce: 10000,
    maxDebounce: 60000,
    quiet: false,
    
    async onLoadDocument({ documentName, connection }) {
        const parts = documentName.split('-');
        const documentId = parts.length > 1 ? parts[1] : documentName;

        if (!documentId) {
            console.log('[LOAD] No document ID');
            return null;
        }

        // Cek apakah baru saja di-load (debounce)
        const now = Date.now();
        const lastLoad = loadedDocuments.get(documentId);
        
        if (lastLoad && (now - lastLoad) < DEBOUNCE_DELAY) {
            console.log(`[LOAD] Document ${documentId} recently loaded, skipping (debounce)`);
            return null; // Return null = gunakan state yang sudah ada
        }
        
        loadedDocuments.set(documentId, now);

        try {
            const pool = await getDbConnection();
            const [rows] = await pool.execute(
                'SELECT yjs_state FROM documents WHERE id = ?',
                [documentId]
            );

            if (rows.length > 0 && rows[0].yjs_state) {
                console.log(`[LOAD] Document ${documentId} loaded from DB`);
                return base64ToUint8Array(rows[0].yjs_state);
            }
            
            console.log(`[LOAD] Document ${documentId} not found, creating new`);
        } catch (error) {
            console.error('[LOAD] Error:', error.message);
        }
        
        return null;
    },

    async onStoreDocument({ documentName, document }) {
        const parts = documentName.split('-');
        const documentId = parts.length > 1 ? parts[1] : documentName;

        if (!documentId) return;

        try {
            const stateUpdate = Y.encodeStateAsUpdate(document);
            const stateString = uint8ArrayToBase64(stateUpdate);

            const pool = await getDbConnection();
            await pool.execute(
                'UPDATE documents SET yjs_state = ?, updated_at = NOW() WHERE id = ?',
                [stateString, documentId]
            );
            
            console.log(`[STORE] Document ${documentId} saved to DB`);
        } catch (error) {
            console.error('[STORE] Error:', error.message);
        }
    },
    
    // Event handlers untuk debugging
    onConnect: (data) => {
        console.log(`🔗 Client connected: ${data.context?.connectionId || 'unknown'}`);
    },
    
    onDisconnect: (data) => {
        console.log(`🔌 Client disconnected: ${data.context?.connectionId || 'unknown'}`);
    },
    
    onListen: () => {
        console.log(`🚀 Hocuspocus server running on port ${process.env.PORT || 1234}`);
    }
});

server.listen();

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('🛑 Shutting down...');
    if (dbPool) {
        await dbPool.end();
    }
    server.destroy();
    process.exit(0);
});