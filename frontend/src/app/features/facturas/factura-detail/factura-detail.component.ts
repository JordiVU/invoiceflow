import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { FacturaService } from '../../../core/services/factura.service';

@Component({
  selector: 'app-factura-detail',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .nav-item {
      display: flex; align-items: center; gap: 10px; padding: 10px 12px;
      border-radius: 8px; color: var(--text-secondary); margin-bottom: 4px;
      cursor: pointer; text-decoration: none; transition: all 0.15s; font-size: 14px;
    }
    .nav-item:hover { color: var(--text-primary); background: rgba(255,255,255,0.05); }
    .btn-secondary {
      background: transparent; color: var(--text-secondary);
      border: 1px solid var(--border); border-radius: 8px;
      padding: 8px 16px; font-family: 'DM Sans', sans-serif;
      cursor: pointer; transition: all 0.2s; font-size: 14px;
    }
    .btn-secondary:hover { border-color: var(--accent-blue); color: var(--accent-blue); }
    .btn-primary {
      background: var(--accent-blue); color: white; border: none; border-radius: 8px;
      padding: 9px 18px; font-family: 'DM Sans', sans-serif; font-weight: 500;
      cursor: pointer; transition: all 0.2s; font-size: 14px;
    }
    .btn-primary:hover { background: #2563eb; transform: translateY(-1px); }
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
          <span class="nav-item active" style="color:var(--accent-blue); background:rgba(59,130,246,0.1);">Facturas</span>
          <span class="nav-item" (click)="router.navigate(['/emisores'])">Emisores</span>
          <span class="nav-item" (click)="router.navigate(['/receptores'])">Receptores</span>
        </nav>
        <button (click)="volver()" class="btn-secondary" style="width:100%; text-align:center;">
          ← Volver
        </button>
      </aside>

      <!-- Contenido principal -->
      <main style="margin-left:240px; flex:1; padding:32px;">

        <div style="margin-bottom:32px;">
          <h1 style="font-family:'Syne',sans-serif; font-size:32px; font-weight:700; color:var(--text-primary);">
            Detalle de factura
          </h1>
        </div>

        <div *ngIf="factura; else cargando">
          <!-- Badge estado y acciones -->
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:24px;">
            <span style="background:rgba(16,185,129,0.1); color:#10b981; border:1px solid rgba(16,185,129,0.2);
                         border-radius:20px; padding:4px 14px; font-size:13px; font-weight:500;">
              Procesada
            </span>
            <div style="display:flex; gap:10px;">
              <button (click)="verDocumento()" class="btn-primary">Ver documento</button>
              <button (click)="descargarDocumento()" class="btn-secondary">Descargar</button>
            </div>
          </div>

          <!-- Tarjeta principal -->
          <div class="card">
            <h2 style="font-family:'Syne',sans-serif; font-size:20px; font-weight:700;
                       color:var(--text-primary); margin-bottom:24px; padding-bottom:16px;
                       border-bottom:1px solid var(--border);">
              Factura {{ factura.numeroFactura }}
            </h2>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Número de factura</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.numeroFactura }}</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Fecha</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.fecha }}</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Emisor</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.nombreEmisor }}</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">CIF Emisor</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.cifEmisor || 'No disponible' }}</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Receptor</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.nombreReceptor }}</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">CIF Receptor</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.cifReceptor || 'No disponible' }}</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Base imponible</div>
                <div style="font-size:20px; font-weight:700; color:#10b981;">{{ factura.baseImponible }}€</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">IVA</div>
                <div style="font-size:20px; font-weight:700; color:#3b82f6;">{{ factura.iva }}%</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Retención</div>
                <div style="color:var(--text-primary); font-size:16px; font-weight:500;">{{ factura.retencion }}%</div>
              </div>
              <div>
                <div style="color:var(--text-secondary); font-size:12px; text-transform:uppercase;
                             letter-spacing:0.5px; margin-bottom:4px;">Total</div>
                <div style="background: rgba(245,158,11,0.1);
                            color: #f59e0b;
                            border: 1px solid rgba(245,158,11,0.2);
                            border-radius: 6px;
                            padding: 4px 10px;
                            font-weight: 600;">{{ calcularTotal(factura) }} EUR</div>
              </div>
            </div>
          </div>
        </div>

        <ng-template #cargando>
          <div style="display:flex; align-items:center; gap:12px; color:var(--text-secondary); margin-top:48px;">
            <div style="width:20px; height:20px; border:2px solid var(--accent-blue);
                         border-top-color:transparent; border-radius:50%;
                         animation:spin 0.8s linear infinite;"></div>
            Cargando factura...
          </div>
          <style>@keyframes spin { to { transform: rotate(360deg); } }</style>
        </ng-template>

      </main>
    </div>
  `
})
export class FacturaDetailComponent implements OnInit {
  factura: any = null;

  constructor(
    private facturaService: FacturaService,
    private route: ActivatedRoute,
    public router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.facturaService.getById(+id).subscribe(data => {
        this.factura = data;
        this.cdr.detectChanges();
      });
    }
  }

  verDocumento(): void {
    this.http.get(`http://localhost:8080/api/facturas/${this.factura.id}/documento`,
      { responseType: 'blob' }
    ).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
    });
  }

  descargarDocumento(): void {
    this.http.get(`http://localhost:8080/api/facturas/${this.factura.id}/documento`,
      { responseType: 'blob' }
    ).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `factura-${this.factura.numeroFactura}`;
      link.click();
    });
  }

  calcularTotal(f: any): number {
    const base = f.baseImponible || 0;
    const iva = base * (f.iva || 0) / 100;
    const retencion = base * (f.retencion || 0) / 100;
    return Math.round((base + iva - retencion) * 100) / 100;
  }

  volver(): void {
    this.router.navigate(['/facturas']);
  }
}
