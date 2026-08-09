// IndexedDB & LocalStorage Hybrid Persistent Storage Engine for ITECHS REPCEN Offline
import { QueuedSyncAction, SyncConflict, OfflineBootstrapData } from '../types';

const DB_NAME = 'ITECHS_REPCEN_OFFLINE_DB';
const DB_VERSION = 1;
const QUEUE_STORAGE_KEY = 'itechs_repcen_offline_sync_queue';
const CACHE_STORAGE_KEY = 'itechs_repcen_offline_bootstrap_cache';
const CONFLICTS_STORAGE_KEY = 'itechs_repcen_offline_conflicts';

class OfflineStore {
  private dbPromise: Promise<IDBDatabase | null>;

  constructor() {
    this.dbPromise = this.initDB();
  }

  private initDB(): Promise<IDBDatabase | null> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        resolve(null);
        return;
      }

      try {
        const request = window.indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event: any) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains('cache')) {
            db.createObjectStore('cache', { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains('queue')) {
            db.createObjectStore('queue', { keyPath: 'actionId' });
          }
          if (!db.objectStoreNames.contains('conflicts')) {
            db.createObjectStore('conflicts', { keyPath: 'id' });
          }
        };

        request.onsuccess = (event: any) => {
          resolve(event.target.result);
        };

        request.onerror = () => {
          console.warn('[OfflineStore] IndexedDB failed to open, falling back to localStorage');
          resolve(null);
        };
      } catch (err) {
        console.warn('[OfflineStore] Error opening IndexedDB, falling back to localStorage', err);
        resolve(null);
      }
    });
  }

  // Save full bootstrap snapshot
  async saveBootstrapCache(data: OfflineBootstrapData): Promise<void> {
    const db = await this.dbPromise;
    if (db) {
      try {
        const tx = db.transaction('cache', 'readwrite');
        const store = tx.objectStore('cache');
        store.put({ key: 'bootstrap', data, updatedAt: new Date().toISOString() });
      } catch (err) {
        console.warn('[OfflineStore] IndexedDB write failed, using localStorage', err);
        localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(data));
      }
    } else {
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(data));
    }
  }

  // Load bootstrap snapshot
  async getBootstrapCache(): Promise<OfflineBootstrapData | null> {
    const db = await this.dbPromise;
    if (db) {
      try {
        return new Promise((resolve) => {
          const tx = db.transaction('cache', 'readonly');
          const store = tx.objectStore('cache');
          const req = store.get('bootstrap');
          req.onsuccess = () => {
            if (req.result && req.result.data) {
              resolve(req.result.data);
            } else {
              const localFallback = localStorage.getItem(CACHE_STORAGE_KEY);
              resolve(localFallback ? JSON.parse(localFallback) : null);
            }
          };
          req.onerror = () => {
            const localFallback = localStorage.getItem(CACHE_STORAGE_KEY);
            resolve(localFallback ? JSON.parse(localFallback) : null);
          };
        });
      } catch {
        const localFallback = localStorage.getItem(CACHE_STORAGE_KEY);
        return localFallback ? JSON.parse(localFallback) : null;
      }
    } else {
      const localFallback = localStorage.getItem(CACHE_STORAGE_KEY);
      return localFallback ? JSON.parse(localFallback) : null;
    }
  }

  // Enqueue a new offline action
  async enqueueAction(action: QueuedSyncAction): Promise<void> {
    const db = await this.dbPromise;
    if (db) {
      try {
        const tx = db.transaction('queue', 'readwrite');
        const store = tx.objectStore('queue');
        store.put(action);
      } catch {
        const queue = this.getQueueFromLocalStorage();
        queue.push(action);
        localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
      }
    } else {
      const queue = this.getQueueFromLocalStorage();
      queue.push(action);
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
    }
  }

  // Get all queued actions
  async getQueue(): Promise<QueuedSyncAction[]> {
    const db = await this.dbPromise;
    if (db) {
      try {
        return new Promise((resolve) => {
          const tx = db.transaction('queue', 'readonly');
          const store = tx.objectStore('queue');
          const req = store.getAll();
          req.onsuccess = () => {
            resolve(req.result || []);
          };
          req.onerror = () => {
            resolve(this.getQueueFromLocalStorage());
          };
        });
      } catch {
        return this.getQueueFromLocalStorage();
      }
    } else {
      return this.getQueueFromLocalStorage();
    }
  }

  // Clear or remove processed items from queue
  async removeActionFromQueue(actionId: string): Promise<void> {
    const db = await this.dbPromise;
    if (db) {
      try {
        const tx = db.transaction('queue', 'readwrite');
        const store = tx.objectStore('queue');
        store.delete(actionId);
      } catch {
        let queue = this.getQueueFromLocalStorage();
        queue = queue.filter((item) => item.actionId !== actionId);
        localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
      }
    } else {
      let queue = this.getQueueFromLocalStorage();
      queue = queue.filter((item) => item.actionId !== actionId);
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
    }
  }

  // Update action in queue (e.g. state = failed or conflict)
  async updateActionInQueue(action: QueuedSyncAction): Promise<void> {
    const db = await this.dbPromise;
    if (db) {
      try {
        const tx = db.transaction('queue', 'readwrite');
        const store = tx.objectStore('queue');
        store.put(action);
      } catch {
        let queue = this.getQueueFromLocalStorage();
        const idx = queue.findIndex((i) => i.actionId === action.actionId);
        if (idx !== -1) queue[idx] = action;
        localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
      }
    } else {
      let queue = this.getQueueFromLocalStorage();
      const idx = queue.findIndex((i) => i.actionId === action.actionId);
      if (idx !== -1) queue[idx] = action;
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
    }
  }

  // Save detected sync conflicts
  async saveConflicts(conflicts: SyncConflict[]): Promise<void> {
    const db = await this.dbPromise;
    if (db) {
      try {
        const tx = db.transaction('conflicts', 'readwrite');
        const store = tx.objectStore('conflicts');
        conflicts.forEach((c) => store.put(c));
      } catch {
        localStorage.setItem(CONFLICTS_STORAGE_KEY, JSON.stringify(conflicts));
      }
    } else {
      localStorage.setItem(CONFLICTS_STORAGE_KEY, JSON.stringify(conflicts));
    }
  }

  async getConflicts(): Promise<SyncConflict[]> {
    const db = await this.dbPromise;
    if (db) {
      try {
        return new Promise((resolve) => {
          const tx = db.transaction('conflicts', 'readonly');
          const store = tx.objectStore('conflicts');
          const req = store.getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => {
            const raw = localStorage.getItem(CONFLICTS_STORAGE_KEY);
            resolve(raw ? JSON.parse(raw) : []);
          };
        });
      } catch {
        const raw = localStorage.getItem(CONFLICTS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      }
    } else {
      const raw = localStorage.getItem(CONFLICTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    }
  }

  private getQueueFromLocalStorage(): QueuedSyncAction[] {
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }
}

export const offlineStore = new OfflineStore();
