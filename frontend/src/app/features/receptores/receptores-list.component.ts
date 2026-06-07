import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-receptores-list',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .nav-item {
      display: flex; align-items: center; gap: 10px; padding: 10px 12px;
      border-radius: 8px; color: var(--text-secondary); margin-bottom: 4px;
      cursor: pointer; text-decoration: none; transition: all 0.15s; font-size: 14px;
    }
    .nav-item:hover { color: var(--text-primary); background: rgba(255,255,255,0.05); }
    .nav-item.active { color: var(--accent-blue); background: rgba(59,130,246,0.1); }
    .btn-secondary {
      background: transparent; color: var(--text-secondary);
      border: 1px solid var(--border); border-radius: 8px;
      padding: 8px 16px; font-family: 'DM Sans', sans-serif;
      cursor: pointer; transition: all 0.2s; font-size: 14px;
    }
    .btn-secondary:hover { border-color: var(--accent-blue); color: var(--accent-blue); }
    .table-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
    .table-row:hover { background: var(--bg-elevated); }
    th {
      padding: 12px 16px; text-align: left; color: var(--text-secondary);
      font-size: 11px; text-transform: uppercase; letter-spacing: 0.6px;
      font-weight: 500; background: var(--bg-elevated);
    }
    td { padding: 14px 16px; }
  `],
  template: `
    <div style="display:flex; min-height:100vh; background:var(--bg-primary);">

      <!-- Sidebar -->
      <aside style="width:240px; background:var(--bg-surface); border-right:1px solid var(--border);
                    display:flex; flex-direction:column; padding:24px;
                    position:fixed; height:100vh; top:0; left:0;">
        <div style="margin-bottom:32px;">
          <div style="font-family:'Syne',sans-serif; font-size:18px; font-weight:700; color:var(--text-primary);">
            InvoiceFlow
          </div>
          <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">Panel de gestión</div>
        </div>
        <nav style="flex:1;">
          <span class="nav-item" (click)="router.navigate(['/facturas'])">Facturas</span>
          <span class="nav-item" (click)="router.navigate(['/emisores'])">Emisores</span>
          <span class="nav-item active">Receptores</span>
        </nav>
        <button (click)="router.navigate(['/login'])" class="btn-secondary" style="width:100%; text-align:center;">
          Cerrar sesión
        </button>
      </aside>

      <!-- Contenido principal -->
      <main style="margin-left:240px; flex:1; padding:32px;">

        <div style="margin-bottom:32px;">
          <h1 style="font-family:'Syne',sans-serif; font-size:32px; font-weight:700; color:var(--text-primary);">
            Receptores
          </h1>
        </div>

        <div class="card" style="padding:0; overflow:hidden;">
          <div *ngIf="receptores.length > 0; else sinDatos">
            <table style="width:100%; border-collapse:collapse;">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>CIF</th>
                  <th>Nombre</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let r of receptores" class="table-row">
                  <td style="color:var(--text-secondary);">{{ r.id }}</td>
                  <td style="color:var(--accent-blue); font-weight:500;">{{ r.cif }}</td>
                  <td style="color:var(--text-primary);">{{ r.nombre }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ng-template #sinDatos>
            <div style="padding:48px; text-align:center; color:var(--text-secondary);">
              <p>No hay receptores disponibles</p>
            </div>
          </ng-template>
        </div>

      </main>
    </div>
  `
})
export class ReceptoresListComponent implements OnInit {
  receptores: any[] = [];

  constructor(
    private http: HttpClient,
    public router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : new HttpHeaders();
    this.http.get<any[]>('http://localhost:8080/api/receptores', { headers }).subscribe(data => {
      this.receptores = [...data];
      this.cdr.detectChanges();
    });
  }
}
