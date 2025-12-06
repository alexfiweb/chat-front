import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Chat } from './features/chat/chat';
import { Login } from './features/login/login';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'chat', component: Chat, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' },
];
