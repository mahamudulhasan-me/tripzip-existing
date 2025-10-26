import { useEffect, useCallback, useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { updatePlanProgress, planCompleted } from '../store/plansSlice';
import webSocketService, {
  WebSocketEventType,
  WebSocketEvent,
  ConnectionStatus,
} from '../services/websocket';

export interface WebSocketHookReturn {
  isConnected: boolean;
  connectionStatus: ConnectionStatus;
  disconnect: () => void;
  reconnect: () => void;
  requestStatus: () => boolean;
  cancelPlan: () => boolean;
  subscribeToCrewUpdates: (crewType: string) => boolean;
}

export const useWebSocket = (
  planId: string | null,
  options?: {
    onConnected?: () => void;
    onDisconnected?: () => void;
    onError?: (error: string) => void;
    onProgress?: (progress: any) => void;
    onCompleted?: (data: any) => void;
    onCrewUpdate?: (update: any) => void;
    shouldConnect?: boolean;
  }
): WebSocketHookReturn => {
  const dispatch = useDispatch();
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({
    isConnected: false,
    reconnectAttempts: 0,
  });

  // Use ref to store the latest options to avoid recreating the callback
  const optionsRef = useRef(options);

  // Update the ref when options change
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const handleWebSocketEvent = useCallback(
    (event: WebSocketEvent) => {
      // Update connection status
      setConnectionStatus(webSocketService.getConnectionStatus());
      const currentOptions = optionsRef.current;

      switch (event.type) {
        case 'progress':
          dispatch(updatePlanProgress(event.data));
          currentOptions?.onProgress?.(event.data);
          break;

        case 'completed':
          dispatch(planCompleted(event.data));
          currentOptions?.onCompleted?.(event.data);
          break;

        case 'error':
          const errorData = {
            planId: event.data.planId || planId!,
            progress: 0,
            currentStep: 'Error',
            error: event.data.error || 'An error occurred',
          };
          dispatch(updatePlanProgress(errorData));
          currentOptions?.onError?.(event.data.error || 'An error occurred');
          break;

        case 'initial_status':
          // Update the plan with initial status from server
          // if (event.data) {
          //   const planData = {
          //     id: event.data.planId,
          //     status: event.data.status,
          //     progress: event.data.progress,
          //     currentItinerary: event.data.itinerary,
          //     creditsUsed: event.data.creditsUsed,
          //     createdAt: event.data.createdAt,
          //     updatedAt: event.data.updatedAt,
          //   };
          //   // Only update if we have meaningful data
          //   if (planData.id && planData.status) {
          //     dispatch(setCurrentPlan(planData as any));
          //   }
          // }
          break;

        case 'crew_update':
          console.log('Crew update:', event.data);
          currentOptions?.onCrewUpdate?.(event.data);
          break;

        case 'plan_cancelled':
          dispatch(
            updatePlanProgress({
              planId: event.data.planId || planId!,
              progress: 0,
              currentStep: 'Cancelled',
              error: 'Plan was cancelled',
            })
          );
          break;

        case 'connected':
          console.log('WebSocket connected for plan:', planId);
          currentOptions?.onConnected?.();
          break;

        case 'disconnected':
          console.log('WebSocket disconnected for plan:', planId);
          currentOptions?.onDisconnected?.();
          break;

        default:
          console.log('Unhandled WebSocket event:', event.type, event.data);
      }
    },
    [dispatch] // Remove planId from dependencies to prevent recreation
  );

  useEffect(() => {
    const shouldConnect = optionsRef.current?.shouldConnect ?? true;
    
    if (!planId) {
      setConnectionStatus({ isConnected: false, reconnectAttempts: 0 });
      return;
    }

    if (!shouldConnect) {
      // Disconnect if we shouldn't be connected
      webSocketService.disconnect();
      setConnectionStatus({ isConnected: false, reconnectAttempts: 0 });
      return;
    }

    // Set up event listeners for all event types
    const eventTypes: WebSocketEventType[] = [
      'progress',
      'completed',
      'error',
      'connected',
      'disconnected',
      'initial_status',
      'crew_update',
      'plan_cancelled',
      'connection_established',
      'pong',
    ];

    eventTypes.forEach(eventType => {
      webSocketService.on(eventType, handleWebSocketEvent);
    });

    // Connect to WebSocket after setting up listeners
    webSocketService.connect(planId);

    // Update connection status initially
    setConnectionStatus(webSocketService.getConnectionStatus());

    // Cleanup on unmount or planId change
    return () => {
      eventTypes.forEach(eventType => {
        webSocketService.off(eventType, handleWebSocketEvent);
      });
      setConnectionStatus({ isConnected: false, reconnectAttempts: 0 });
    };
  }, [planId, options?.shouldConnect]); // Add shouldConnect to dependencies

  // Cleanup on unmount - disconnect only when component unmounts completely
  useEffect(() => {
    return () => {
      // Only disconnect if no planId (component is truly unmounting)
      if (!planId) {
        webSocketService.disconnect();
      }
    };
  }, [planId]);

  return {
    isConnected: connectionStatus.isConnected,
    connectionStatus,
    disconnect: () => webSocketService.disconnect(),
    reconnect: () => webSocketService.forceReconnect(),
    requestStatus: () => webSocketService.requestStatus(),
    cancelPlan: () => webSocketService.cancelPlan(),
    subscribeToCrewUpdates: (crewType: string) => webSocketService.subscribeToCrewUpdates(crewType),
  };
};
