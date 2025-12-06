import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

interface PrivateMessage {
  from: string;
  to: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:4000');
  }

  // Registrar usuario con su ID
  register(userId: string) {
    this.socket.emit('register', userId);
  }

  // Enviar mensaje privado
  sendPrivateMessage(from: string, to: string, message: string) {
    this.socket.emit('privateMessage', { from, to, message });
  }

  // Escuchar mensajes entrantes (nueva conversación)
  onNewConversation(): Observable<PrivateMessage> {
    return new Observable<PrivateMessage>(observer => {
      this.socket.on('newConversation', (data: PrivateMessage) => {
        observer.next(data);
      });
    });
  }
}
