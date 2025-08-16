import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { config } from '../config/config';

class SignalRService {
  private connection: HubConnection | null = null;
  private isConnected = false;

  // URL del hub de SignalR
  private hubUrl = config.SIGNALR_HUB_URL;

  // Callbacks para manejar eventos
  private onFavoritesUpdated: ((username: string) => void) | null = null;

  // Conectar al hub de SignalR
  async connect(): Promise<void> {
    try {
      console.log('🔌 Conectando a SignalR Hub:', this.hubUrl);
      
      this.connection = new HubConnectionBuilder()
        .withUrl(this.hubUrl)
        .withAutomaticReconnect()
        .configureLogging(LogLevel.Information)
        .build();

      // Configurar handlers de eventos
      this.setupEventHandlers();

      // Iniciar conexión
      await this.connection.start();
      this.isConnected = true;
      
      console.log('✅ Conectado exitosamente a SignalR Hub');
    } catch (error) {
      console.error('❌ Error conectando a SignalR Hub:', error);
      this.isConnected = false;
      throw error;
    }
  }

  // Configurar handlers de eventos
  private setupEventHandlers(): void {
    if (!this.connection) return;

    // Escuchar actualizaciones de favoritos
    this.connection.on('FavoritesUpdated', (username: string) => {
      console.log('🔄 SignalR: Favoritos actualizados para usuario:', username);
      if (this.onFavoritesUpdated) {
        this.onFavoritesUpdated(username);
      }
    });

    // Handler de reconexión
    this.connection.onreconnecting((error) => {
      console.log('🔄 SignalR: Reconectando...', error);
      this.isConnected = false;
    });

    this.connection.onreconnected((connectionId) => {
      console.log('✅ SignalR: Reconectado exitosamente. ConnectionId:', connectionId);
      this.isConnected = true;
    });

    this.connection.onclose((error) => {
      console.log('❌ SignalR: Conexión cerrada', error);
      this.isConnected = false;
    });
  }

  // Desconectar del hub
  async disconnect(): Promise<void> {
    if (this.connection && this.isConnected) {
      try {
        await this.connection.stop();
        this.isConnected = false;
        this.connection = null;
        console.log('🔌 Desconectado de SignalR Hub');
      } catch (error) {
        console.error('❌ Error desconectando de SignalR Hub:', error);
      }
    }
  }

  // Verificar si está conectado
  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  // Configurar callback para actualizaciones de favoritos
  onFavoritesUpdatedCallback(callback: (username: string) => void): void {
    this.onFavoritesUpdated = callback;
  }

  // Remover callback
  removeFavoritesUpdatedCallback(): void {
    this.onFavoritesUpdated = null;
  }
}

// Exportar instancia singleton
export const signalRService = new SignalRService();
export default signalRService;
