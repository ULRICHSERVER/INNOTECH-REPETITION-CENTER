// Core Synchronization Engine & Network Manager for ITECHS REPCEN
import { NetworkSyncStatus, QueuedSyncAction, OfflineActionType, SyncConflict, SyncBatchResponse, OfflineBootstrapData } from '../types';
import { offlineStore } from './offlineStore';

export type SyncStatusListener = (status: NetworkSyncStatus, queueLength: number, lastSyncedAt: string | null) => void;

class SyncEngine {
  private status: NetworkSyncStatus = 'Online';
  private queueLength: number = 0;
  private lastSyncedAt: string | null = null;
  private listeners: SyncStatusListener[] = [];
  private isSyncingInProgress: boolean = false;
  private simulatedOfflineMode: boolean = false;
  private pingIntervalId: any = null;
  private deviceId: string;

  constructor() {
    this.deviceId = this.getOrCreateDeviceId();
    this.initNetworkDetection();
  }

  private getOrCreateDeviceId(): string {
    if (typeof window === 'undefined') return 'server-dev-01';
    let devId = localStorage.getItem('itechs_repcen_device_id');
    if (!devId) {
      devId = `DEV-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Date.now().toString(36)}`;
      localStorage.setItem('itechs_repcen_device_id', devId);
    }
    return devId;
  }

  private async initNetworkDetection() {
    if (typeof window === 'undefined') return;

    // Load initial queue state
    const queue = await offlineStore.getQueue();
    this.queueLength = queue.length;

    // Initial check
    await this.checkConnectivity();

    // Listen to browser online/offline events
    window.addEventListener('online', () => {
      console.log('[SyncEngine] Network connection restored (browser event)');
      this.checkConnectivity();
    });

    window.addEventListener('offline', () => {
      console.log('[SyncEngine] Network connection lost (browser event)');
      this.setStatus('Offline');
    });

    // Periodic heartbeat ping every 15 seconds to ensure server is actually reachable
    this.pingIntervalId = setInterval(() => {
      this.checkConnectivity();
    }, 15000);
  }

  // Ping backend to confirm real internet/server reachability
  async checkConnectivity(): Promise<boolean> {
    if (this.simulatedOfflineMode) {
      this.setStatus('Offline');
      return false;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      this.setStatus('Offline');
      return false;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const response = await fetch('/api/sync/ping', {
        method: 'GET',
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        if (this.status === 'Offline' || this.status === 'Sync Failed') {
          console.log('[SyncEngine] Server ping succeeded. Triggering auto sync.');
          this.triggerSync();
        } else if (this.queueLength > 0 && this.status !== 'Syncing') {
          this.setStatus('Pending Changes');
        } else if (this.status !== 'Syncing') {
          this.setStatus('Online');
        }
        return true;
      } else {
        this.setStatus('Offline');
        return false;
      }
    } catch {
      this.setStatus('Offline');
      return false;
    }
  }

  // Toggle offline simulation mode for testing
  setSimulatedOffline(offline: boolean) {
    this.simulatedOfflineMode = offline;
    if (offline) {
      this.setStatus('Offline');
    } else {
      this.checkConnectivity();
    }
  }

  isSimulatedOffline(): boolean {
    return this.simulatedOfflineMode;
  }

  // Subscribe to network sync status changes
  subscribe(listener: SyncStatusListener): () => void {
    this.listeners.push(listener);
    // Send current state immediately
    listener(this.status, this.queueLength, this.lastSyncedAt);

    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private setStatus(newStatus: NetworkSyncStatus) {
    this.status = newStatus;
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach((l) => l(this.status, this.queueLength, this.lastSyncedAt));
  }

  getStatus(): NetworkSyncStatus {
    return this.status;
  }

  getQueueLength(): number {
    return this.queueLength;
  }

  getLastSyncedAt(): string | null {
    return this.lastSyncedAt;
  }

  getDeviceId(): string {
    return this.deviceId;
  }

  // Enqueue a mutation action to sync queue
  async enqueueAction(
    actionType: OfflineActionType,
    payload: any,
    user: string = 'Current User',
    version: number = 1
  ): Promise<QueuedSyncAction> {
    const isFinancial = actionType === 'add_payment' || actionType === 'add_expense';
    const actionId = `ACT-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    let financialAuditHash: string | undefined = undefined;
    if (isFinancial) {
      const amount = payload.amount || 0;
      financialAuditHash = `CLIENT-AUDIT-${actionId}-${amount}-${Date.now()}`;
    }

    const actionItem: QueuedSyncAction = {
      actionId,
      actionType,
      payload,
      timestamp: new Date().toISOString(),
      user,
      deviceId: this.deviceId,
      version,
      status: 'pending',
      attempts: 0,
      isFinancial,
      financialAuditHash
    };

    await offlineStore.enqueueAction(actionItem);

    const queue = await offlineStore.getQueue();
    this.queueLength = queue.length;

    console.log(`[SyncEngine] Enqueued action ${actionType} (ID: ${actionId}). Queue length: ${this.queueLength}`);

    if (this.status === 'Online' || this.status === 'Synced') {
      this.triggerSync();
    } else {
      this.setStatus('Pending Changes');
    }

    return actionItem;
  }

  // Trigger Sync Queue upload & Server Data Download
  async triggerSync(): Promise<{ success: boolean; processedCount: number; message: string }> {
    if (this.isSyncingInProgress) {
      return { success: false, processedCount: 0, message: 'Sync already in progress' };
    }

    const isConnected = await this.checkConnectivity();
    if (!isConnected) {
      this.setStatus('Offline');
      return { success: false, processedCount: 0, message: 'Device is offline. Queued items retained.' };
    }

    this.isSyncingInProgress = true;
    this.setStatus('Syncing');

    try {
      const queue = await offlineStore.getQueue();
      this.queueLength = queue.length;

      let processedCount = 0;

      if (queue.length > 0) {
        console.log(`[SyncEngine] Uploading ${queue.length} pending queued actions to server...`);

        const response = await fetch('/api/sync/process-queue', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ actions: queue })
        });

        if (!response.ok) {
          throw new Error(`Server returned HTTP ${response.status}`);
        }

        const batchResult: SyncBatchResponse = await response.json();

        // Process batch items result
        for (const resItem of batchResult.results) {
          if (resItem.status === 'SUCCESS' || resItem.status === 'REPLAY_IGNORED') {
            await offlineStore.removeActionFromQueue(resItem.actionId);
            processedCount++;
          } else if (resItem.status === 'CONFLICT' && resItem.conflictDetails) {
            // Store conflict
            const currentConflicts = await offlineStore.getConflicts();
            currentConflicts.unshift(resItem.conflictDetails);
            await offlineStore.saveConflicts(currentConflicts);

            // Update queue status
            const queueItem = queue.find((q) => q.actionId === resItem.actionId);
            if (queueItem) {
              queueItem.status = 'conflict';
              queueItem.lastErrorMessage = resItem.message;
              await offlineStore.updateActionInQueue(queueItem);
            }
          } else {
            // Validation Error or processing error
            const queueItem = queue.find((q) => q.actionId === resItem.actionId);
            if (queueItem) {
              queueItem.status = 'failed';
              queueItem.attempts = (queueItem.attempts || 0) + 1;
              queueItem.lastErrorMessage = resItem.message;
              await offlineStore.updateActionInQueue(queueItem);
            }
          }
        }
      }

      // Download fresh master bootstrap snapshot to update local IndexedDB cache
      await this.downloadBootstrapSnapshot();

      const remainingQueue = await offlineStore.getQueue();
      this.queueLength = remainingQueue.length;
      this.lastSyncedAt = new Date().toLocaleTimeString();

      if (this.queueLength > 0) {
        this.setStatus('Pending Changes');
      } else {
        this.setStatus('Synced');
        setTimeout(() => {
          if (this.status === 'Synced') {
            this.setStatus('Online');
          }
        }, 3000);
      }

      this.isSyncingInProgress = false;
      return { success: true, processedCount, message: `Successfully synchronized ${processedCount} actions.` };

    } catch (err: any) {
      console.error('[SyncEngine] Synchronization failed:', err);
      this.isSyncingInProgress = false;
      this.setStatus('Sync Failed');
      return { success: false, processedCount: 0, message: err.message || 'Sync failed' };
    }
  }

  // Fetch and cache master bootstrap data snapshot
  async downloadBootstrapSnapshot(): Promise<OfflineBootstrapData | null> {
    try {
      const response = await fetch('/api/sync/bootstrap');
      if (!response.ok) return null;

      const result = await response.json();
      if (result.success && result.data) {
        await offlineStore.saveBootstrapCache(result.data);
        return result.data;
      }
      return null;
    } catch {
      return null;
    }
  }

  // Fetch local or cached bootstrap snapshot
  async getCachedData(): Promise<OfflineBootstrapData | null> {
    const cached = await offlineStore.getBootstrapCache();
    if (cached) return cached;

    // If online, try downloading fresh snapshot
    if (this.status === 'Online') {
      return await this.downloadBootstrapSnapshot();
    }

    return null;
  }

  // Conflict Resolution
  async resolveConflict(
    conflictId: string,
    strategy: 'Keep local' | 'Keep server' | 'Merge' | 'Ask authorized administrator',
    mergedData?: any,
    user: string = 'Authorized Admin'
  ): Promise<boolean> {
    try {
      const response = await fetch('/api/sync/resolve-conflict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conflictId, strategy, mergedData, user })
      });

      if (response.ok) {
        // Remove from local conflict list or update status
        let localConflicts = await offlineStore.getConflicts();
        localConflicts = localConflicts.filter((c) => c.id !== conflictId);
        await offlineStore.saveConflicts(localConflicts);

        // Re-trigger sync to refresh data
        this.triggerSync();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }
}

export const syncEngine = new SyncEngine();
