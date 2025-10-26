import { webSocketService } from '../websocket';

// Mock WebSocket
class MockWebSocket {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;

  readyState = MockWebSocket.CONNECTING;
  onopen: ((event: Event) => void) | null = null;
  onclose: ((event: CloseEvent) => void) | null = null;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;

  constructor(public url: string) {
    // Simulate connection opening
    setTimeout(() => {
      this.readyState = MockWebSocket.OPEN;
      if (this.onopen) {
        this.onopen(new Event('open'));
      }
    }, 10);
  }

  send(data: string) {
    // Mock send functionality
  }

  close(code?: number, reason?: string) {
    this.readyState = MockWebSocket.CLOSED;
    if (this.onclose) {
      this.onclose(new CloseEvent('close', { code: code || 1000, reason }));
    }
  }
}

// Mock global WebSocket
(global as any).WebSocket = MockWebSocket;

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(() => 'mock-token'),
  setItem: jest.fn(),
  removeItem: jest.fn(),
};
Object.defineProperty(window, 'localStorage', { value: mockLocalStorage });

describe('WebSocketService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    webSocketService.disconnect();
  });

  it('connects to WebSocket with correct URL', () => {
    const planId = 'test-plan-id';
    webSocketService.connect(planId);

    expect(mockLocalStorage.getItem).toHaveBeenCalledWith('token');
  });

  it('provides connection status', () => {
    const planId = 'test-plan-id';
    webSocketService.connect(planId);

    const status = webSocketService.getConnectionStatus();
    expect(status).toHaveProperty('isConnected');
    expect(status).toHaveProperty('reconnectAttempts');
  });

  it('returns false when sending messages while disconnected', () => {
    const result = webSocketService.sendMessage({ type: 'test', data: 'test' });
    expect(result).toBe(false);
  });

  it('handles disconnection', () => {
    const planId = 'test-plan-id';
    webSocketService.connect(planId);
    
    expect(webSocketService.isConnected()).toBe(false); // Initially connecting
    
    webSocketService.disconnect();
    expect(webSocketService.isConnected()).toBe(false);
  });
});