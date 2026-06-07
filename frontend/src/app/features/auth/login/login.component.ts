import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  styles: [`
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .login-card { animation: fadeInUp 0.6s ease-out; }
    .login-btn:hover { opacity: 0.88; transform: translateY(-1px); }
    .login-input:focus { border-color: #3b82f6 !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
  `],
  template: `
    <div style="min-height:100vh; display:flex; align-items:center; justify-content:center;
                background: radial-gradient(ellipse at 20% 50%, #1e3a5f 0%, #0f1117 50%, #0d1b2e 100%);">

      <div class="login-card"
           style="background:rgba(26,29,39,0.9); backdrop-filter:blur(20px);
                  border:1px solid rgba(59,130,246,0.2); border-radius:16px;
                  padding:48px; width:400px;">

        <!-- Icono -->
        <div style="width:64px; height:64px; background:linear-gradient(135deg,#3b82f6,#06b6d4);
                    border-radius:50%; display:flex; align-items:center; justify-content:center;
                    margin:0 auto 24px; font-size:28px;">
        </div>

        <h1 style="font-family:'Syne',sans-serif; font-size:28px; font-weight:700;
                   color:white; text-align:center; margin-bottom:8px;">
          Gestión de Facturas
        </h1>
        <p style="color:#94a3b8; text-align:center; margin-bottom:32px; font-size:15px;">
          Accede a tu plataforma
        </p>

        <!-- Usuario -->
        <div style="margin-bottom:16px;">
          <label style="display:block; color:#94a3b8; font-size:13px; margin-bottom:6px;">Usuario</label>
          <input class="login-input" [(ngModel)]="username" name="username" type="text"
                 placeholder="Tu usuario"
                 style="width:100%; background:#222536; color:#f1f5f9; border:1px solid #2d3148;
                        border-radius:8px; padding:10px 14px; font-family:'DM Sans',sans-serif;
                        outline:none; transition:border-color 0.2s, box-shadow 0.2s;" />
        </div>

        <!-- Contraseña -->
        <div style="margin-bottom:24px;">
          <label style="display:block; color:#94a3b8; font-size:13px; margin-bottom:6px;">Contraseña</label>
          <input class="login-input" [(ngModel)]="password" name="password" type="password"
                 placeholder="••••••••"
                 style="width:100%; background:#222536; color:#f1f5f9; border:1px solid #2d3148;
                        border-radius:8px; padding:10px 14px; font-family:'DM Sans',sans-serif;
                        outline:none; transition:border-color 0.2s, box-shadow 0.2s;" />
        </div>

        <!-- Error -->
        @if (errorMsg) {
          <div style="background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3);
                      border-radius:8px; padding:10px 14px; color:#ef4444;
                      font-size:14px; margin-bottom:16px;">
            {{ errorMsg }}
          </div>
        }

        <!-- Botón -->
        <button class="login-btn" (click)="onLogin()"
                style="width:100%; background:linear-gradient(135deg,#3b82f6,#06b6d4);
                       color:white; border:none; border-radius:8px; padding:12px;
                       font-family:'DM Sans',sans-serif; font-weight:500; font-size:15px;
                       cursor:pointer; transition:all 0.2s;">
          Iniciar sesión
        </button>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    this.errorMsg = '';
    this.authService.login(this.username, this.password).subscribe({
      next: (res: any) => {
        this.authService.saveToken(res.token);
        this.router.navigate(['/facturas']);
      },
      error: () => {
        this.errorMsg = 'Usuario o contraseña incorrectos.';
      }
    });
  }
}
