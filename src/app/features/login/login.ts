import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
declare const google: any;

@Component({
  selector: 'app-login',
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  loading = signal(false);

  ngOnInit() {
    google.accounts.id.initialize({
      client_id:
        '358168719648-nmu5i64o6hu6rhpksoeeueb9nkm5jac1.apps.googleusercontent.com',
      callback: (response: any) => this.handleCredentialResponse(response),
    });

    google.accounts.id.renderButton(document.getElementById('googleBtn'), {
      theme: 'filled_blue',
      size: 'large',
      shape: 'pill',
      text: 'continue_with',
      width: 280,
    });
  }

  handleCredentialResponse(response: any) {
    this.loading.set(true);
    this.authService.loginWithGoogle(response.credential).subscribe({
      next: (res) => {
        this.authService.setUser(res.user);
        this.router.navigate(['/chat']);
      },
      error: (err) => {
        console.error('Login error', err);
        this.loading.set(false);
      },
    });
  }
}
