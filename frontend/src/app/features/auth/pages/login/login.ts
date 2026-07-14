import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth-service';
import { NotificationService } from '../../../../core/services/notification-service';
import { LoginPayload } from './models/login-payload';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);

  form = this.fb.group({
    usuario: ['', Validators.required],
    password: ['', Validators.required],
  });

  onClick() {
    if (this.form.valid) {
      this.authService.login(this.form.value as LoginPayload).subscribe({
        next: (res) => {
          this.authService.setToken(res.data.token);
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.notification.error('Usuario o contraseña incorrectos');
        },
      });
    } else {
      this.notification.warning('Completa usuario y contraseña');
    }
  }
}
