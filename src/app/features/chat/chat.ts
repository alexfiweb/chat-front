import { Component, OnInit, signal } from '@angular/core';
import { SocketService } from '../../core/services/socket.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConversationPreview } from '../../core/models/conversation-list.model';
import { Conversation } from '../../core/models/conversation.model';
import { computed } from '@angular/core';

export const CONVERSATION_LIST: ConversationPreview[] = [
  {
    id: '1',
    name: 'María González',
    avatar: 'https://i.pravatar.cc/100?img=1',
    lastMessage: '¡Genial! Entonces lo enviamos mañana por la mañana.',
    lastMessageTime: '12:46',
    unreadCount: 3,
    isGroup: false,
    online: true,
  },
  {
    id: '2',
    name: 'Carlos López',
    avatar: 'https://i.pravatar.cc/100?img=2',
    lastMessage: 'Ok perfecto. Lo hablamos luego.',
    lastMessageTime: '11:10',
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: '3',
    name: 'Equipo Proyecto 🚀',
    avatar: 'https://i.pravatar.cc/100?img=3',
    lastMessage:
      'Documento actualizado — revisad los comentarios cuando podáis.',
    lastMessageTime: 'Ayer',
    unreadCount: 5,
    isGroup: true,
  },
];

export const CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'María González',
    avatar: 'https://i.pravatar.cc/100?img=1',
    isGroup: false,
    participants: [
      { id: '1', name: 'Tú' },
      {
        id: '2',
        name: 'María González',
        avatar: 'https://i.pravatar.cc/100?img=1',
      },
    ],
    messages: [
      {
        id: 'm1',
        senderId: '2',
        senderName: 'María González',
        senderAvatar: 'https://i.pravatar.cc/100?img=1',
        content: '¡Hola! ¿Has podido revisar el documento que te envié?',
        timestamp: '12:43',
        isOwn: false,
      },
      {
        id: 'm2',
        senderId: '1',
        senderName: 'Tú',
        content: 'Sí, lo estuve viendo esta mañana. Está perfecto 👌',
        timestamp: '12:45',
        isOwn: true,
      },
      {
        id: 'm3',
        senderId: '2',
        senderName: 'María González',
        senderAvatar: 'https://i.pravatar.cc/100?img=1',
        content: '¡Genial! Entonces lo enviamos mañana por la mañana.',
        timestamp: '12:46',
        isOwn: false,
      },
    ],
  },
  {
    id: '3',
    name: 'Equipo Proyecto 🚀',
    avatar: 'https://i.pravatar.cc/100?img=3',
    isGroup: true,
    participants: [
      { id: '1', name: 'Tú' },
      { id: '2', name: 'Carlos', avatar: 'https://i.pravatar.cc/100?img=2' },
      { id: '3', name: 'Laura', avatar: 'https://i.pravatar.cc/100?img=4' },
      { id: '4', name: 'María', avatar: 'https://i.pravatar.cc/100?img=1' },
    ],
    messages: [
      {
        id: 'm1',
        senderId: '2',
        senderName: 'Carlos',
        senderAvatar: 'https://i.pravatar.cc/100?img=2',
        content: 'Chicos, acabo de actualizar el documento de entregas.',
        timestamp: '11:02',
        isOwn: false,
      },
      {
        id: 'm2',
        senderId: '3',
        senderName: 'Laura',
        senderAvatar: 'https://i.pravatar.cc/100?img=4',
        content: 'Perfecto, lo reviso en un momento 🙌',
        timestamp: '11:04',
        isOwn: false,
      },
      {
        id: 'm3',
        senderId: '1',
        senderName: 'Tú',
        content: 'Acabo de verlo, muy bien organizado 👍',
        timestamp: '11:06',
        isOwn: true,
      },
      {
        id: 'm4',
        senderId: '4',
        senderName: 'María',
        senderAvatar: 'https://i.pravatar.cc/100?img=1',
        content: '¡Gracias! Quedó listo para enviar.',
        timestamp: '11:10',
        isOwn: false,
      },
    ],
  },
];

interface Conversation1 {
  participants: string[];
  messages: { from: string; message: string }[];
}

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat implements OnInit {
  userId = 'user1'; // cambiar dinámicamente (login, etc.)
  targetUser = 'user2'; // destinatario
  nuevoMensaje = '';

  conversations1: Conversation1[] = [];

participantsNames = computed(() => {
  const convo = this.selectedConversation();
  if (!convo?.participants) return '';
  return convo.participants.map(p => p.name).join(', ');
});
  constructor(private socketService: SocketService) {}
  conversations = CONVERSATION_LIST;
  selectedConversation = signal<Conversation | null>(null);

  openChat(id: string) {
    const convo = CONVERSATIONS.find((c) => c.id === id);
    if (convo) this.selectedConversation.set(convo);
  }
  ngOnInit() {
    this.socketService.register(this.userId);

    this.socketService.onNewConversation().subscribe((data) => {
      let conv = this.conversations1.find(
        (c) =>
          c.participants.includes(data.from) && c.participants.includes(data.to)
      );

      if (!conv) {
        conv = {
          participants: [data.from, data.to],
          messages: [],
        };
        this.conversations1.push(conv);
      }

      conv.messages.push({ from: data.from, message: data.message });
    });
  }

  enviar() {
    if (this.nuevoMensaje.trim()) {
      this.socketService.sendPrivateMessage(
        this.userId,
        this.targetUser,
        this.nuevoMensaje
      );
      this.nuevoMensaje = '';
    }
  }
}
