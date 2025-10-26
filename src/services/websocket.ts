import { PlanProgress } from '../store/plansSlice';

export type WebSocketEventType =
  | 'progress'
  | 'completed'
  | 'error'
  | 'connected'
  | 'disconnected'
  | 'initial_status'
  | 'plan_cancelled'
  | 'crew_update'
  | 'connection_established'
  | 'pong';

export interface WebSocketEvent {
  type: WebSocketEventType;
  data?: any;
}

export type WebSocketEventHandler = (event: WebSocketEvent) => void;

export interface ConnectionStatus {
  isConnected: boolean;
  reconnectAttempts: number;
  lastError?: string;
  connectionTime?: number;
}

class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 1000;
  private maxReconnectInterval = 30000; // 30 seconds max
  private eventHandlers: Map<WebSocketEventType, WebSocketEventHandler[]> = new Map();
  private planId: string | null = null;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private pingTimer: NodeJS.Timeout | null = null;
  private connectionTime: number | null = null;
  private lastError: string | null = null;
  private isManuallyDisconnected = false;
  private lastConnectionAttempt = 0;
  private connectionDebounceMs = 1000; // Prevent connections within 1 second

  connect(planId: string): void {
    // Debounce connection attempts
    const now = Date.now();
    if (now - this.lastConnectionAttempt < this.connectionDebounceMs) {
      console.log('WebSocket connection debounced, too soon since last attempt');
      return;
    }
    this.lastConnectionAttempt = now;

    // If already connected to the same plan, don't reconnect
    if (this.ws?.readyState === WebSocket.OPEN && this.planId === planId) {
      console.log('WebSocket already connected to plan:', planId);
      return;
    }

    // If connecting to a different plan, disconnect first
    if (this.ws && this.planId && this.planId !== planId) {
      console.log('Switching from plan', this.planId, 'to', planId);
      this.disconnect();
      // Add small delay to ensure cleanup is complete
      setTimeout(() => this.connect(planId), 100);
      return;
    }

    // If already connecting to the same plan, don't start another connection
    if (this.ws?.readyState === WebSocket.CONNECTING && this.planId === planId) {
      console.log('WebSocket already connecting to plan:', planId);
      return;
    }

    // If there's an existing connection in any state, clean it up first
    if (this.ws && this.ws.readyState !== WebSocket.CLOSED) {
      console.log('Cleaning up existing WebSocket connection');
      this.ws.close();
      this.ws = null;
    }

    this.planId = planId;
    this.isManuallyDisconnected = false;
    this.lastError = null;

    const token = localStorage.getItem('token');
    if (!token) {
      this.lastError = 'No authentication token found';
      this.emit('error', { error: this.lastError });
      return;
    }

    // Determine WebSocket URL based on current protocol
    const host =
      process.env.REACT_APP_WS_URL ||
      (window.location.protocol === 'https:'
        ? `wss://${window.location.host}`
        : `ws://${window.location.host}`);

    const wsUrl = `${host}/ws/plans/${planId}?token=${encodeURIComponent(token)}`;

    try {
      console.log('Connecting to WebSocket:', wsUrl.replace(/token=[^&]+/, 'token=***'));
      this.ws = new WebSocket(wsUrl);
      this.setupEventListeners();
    } catch (error) {
      console.error('WebSocket connection failed:', error);
      this.lastError = 'Connection failed';
      this.emit('error', { error: this.lastError });
    }
  }

  disconnect(): void {
    this.isManuallyDisconnected = true;
    this.clearTimers();

    if (this.ws) {
      // Remove event listeners before closing to prevent unwanted events
      this.ws.onopen = null;
      this.ws.onmessage = null;
      this.ws.onclose = null;
      this.ws.onerror = null;

      if (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING) {
        this.ws.close(1000, 'Manual disconnect');
      }
      this.ws = null;
    }

    this.planId = null;
    this.reconnectAttempts = 0;
    this.connectionTime = null;
    this.lastError = null;
  }

  private clearTimers(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private setupEventListeners(): void {
    if (!this.ws) return;

    this.ws.onopen = () => {
      console.log('WebSocket connected to plan:', this.planId);
      this.reconnectAttempts = 0;
      this.connectionTime = Date.now();
      this.lastError = null;
      this.startPingInterval();
      this.emit('connected', { planId: this.planId, timestamp: new Date().toISOString() });
    };

    this.ws.onmessage = event => {
      try {
        const data = JSON.parse(event.data);
        this.handleMessage(data);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
        this.lastError = 'Failed to parse message';
      }
    };

    this.ws.onclose = event => {
      console.log('WebSocket disconnected:', event.code, event.reason);
      this.clearTimers();
      this.connectionTime = null;

      this.emit('disconnected', {
        code: event.code,
        reason: event.reason,
        planId: this.planId,
      });

      // Only attempt to reconnect if not manually disconnected and not a normal closure
      if (
        !this.isManuallyDisconnected &&
        event.code !== 1000 &&
        this.reconnectAttempts < this.maxReconnectAttempts
      ) {
        this.attemptReconnect();
      }
    };

    this.ws.onerror = error => {
      console.error('WebSocket error:', error);
      this.lastError = 'WebSocket connection error';
      this.emit('error', {
        error: this.lastError,
        planId: this.planId,
        timestamp: new Date().toISOString(),
      });
    };
  }

  private startPingInterval(): void {
    // Send ping every 30 seconds to keep connection alive
    this.pingTimer = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.sendMessage({
          type: 'ping',
          timestamp: Date.now(),
        });
      }
    }, 30000);
  }

  private handleMessage(data: any): void {
    const messageType = data.type;
    console.info('Websocket received message of type:', messageType);

    switch (messageType) {
      case 'progress_update':
        this.emit('progress', {
          planId: data.plan_id || this.planId,
          progress: data.progress,
          currentStep: data.current_step,
          estimatedTimeRemaining: data.estimated_time_remaining,
          timestamp: data.timestamp,
        } as PlanProgress);
        break;

      case 'plan_completed':
        this.emit('completed', {
          planId: data.plan_id || this.planId,
          itinerary: data.itinerary,
          status: data.status,
          timestamp: data.timestamp,
        });
        break;

      case 'plan_error':
        this.emit('error', {
          planId: data.plan_id || this.planId,
          error: data.error_message,
          errorType: data.error_type,
          status: data.status,
          timestamp: data.timestamp,
        });
        break;

      case 'crew_update':
        this.emit('crew_update', {
          planId: data.plan_id || this.planId,
          crewType: data.crew_type,
          status: data.status,
          data: data.data,
          timestamp: data.timestamp,
        });
        break;

      case 'initial_status':
        this.emit('initial_status', {
          planId: data.plan_id || this.planId,
          status: data.status,
          progress: data.progress,
          itinerary: data.itinerary,
          creditsUsed: data.credits_used,
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        });
        break;

      case 'connection_established':
        console.log('WebSocket connection established for plan:', data.plan_id);
        break;

      case 'pong':
        // Handle ping response - connection is alive
        break;

      case 'plan_cancelled':
        this.emit('plan_cancelled', {
          planId: data.plan_id || this.planId,
          message: data.message,
          timestamp: data.timestamp,
        });
        break;

      default:
        console.warn('Unknown WebSocket message type:', messageType, data);
    }
  }

  private attemptReconnect(): void {
    if (!this.planId || this.isManuallyDisconnected) return;

    this.reconnectAttempts++;
    const delay = Math.min(
      this.reconnectInterval * Math.pow(2, this.reconnectAttempts - 1),
      this.maxReconnectInterval
    );

    console.log(
      `Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms`
    );

    this.reconnectTimer = setTimeout(() => {
      if (this.planId && !this.isManuallyDisconnected) {
        this.connect(this.planId);
      }
    }, delay);
  }

  on(eventType: WebSocketEventType, handler: WebSocketEventHandler): void {
    if (!this.eventHandlers.has(eventType)) {
      this.eventHandlers.set(eventType, []);
    }
    this.eventHandlers.get(eventType)!.push(handler);
  }

  off(eventType: WebSocketEventType, handler: WebSocketEventHandler): void {
    const handlers = this.eventHandlers.get(eventType);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  private emit(eventType: WebSocketEventType, data: any): void {
    const handlers = this.eventHandlers.get(eventType);
    if (handlers) {
      handlers.forEach(handler => {
        try {
          handler({ type: eventType, data });
        } catch (error) {
          console.error('Error in WebSocket event handler:', error);
        }
      });
    }
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  getConnectionStatus(): ConnectionStatus {
    return {
      isConnected: this.isConnected(),
      reconnectAttempts: this.reconnectAttempts,
      lastError: this.lastError || undefined,
      connectionTime: this.connectionTime || undefined,
    };
  }

  sendMessage(message: any): boolean {
    if (!this.isConnected()) {
      console.warn('Cannot send message: WebSocket not connected');
      return false;
    }

    try {
      this.ws!.send(JSON.stringify(message));
      return true;
    } catch (error) {
      console.error('Failed to send WebSocket message:', error);
      this.lastError = 'Failed to send message';
      return false;
    }
  }

  requestStatus(): boolean {
    return this.sendMessage({
      type: 'get_status',
      timestamp: Date.now(),
    });
  }

  cancelPlan(): boolean {
    return this.sendMessage({
      type: 'cancel_plan',
      timestamp: Date.now(),
    });
  }

  subscribeToCrewUpdates(crewType: string): boolean {
    return this.sendMessage({
      type: 'subscribe_crew',
      crew_type: crewType,
      timestamp: Date.now(),
    });
  }

  // Force reconnect (useful for manual retry)
  forceReconnect(): void {
    if (this.planId) {
      this.disconnect();
      setTimeout(() => {
        if (this.planId) {
          this.connect(this.planId);
        }
      }, 1000);
    }
  }
}

export const webSocketService = new WebSocketService();
export default webSocketService;
