import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FacturaService } from '../../../core/services/factura.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-facturas-list',
  standalone: true,
  imports: [CommonModule, NgIf, FormsModule],
  styles: [`
    .nav-item {
      display: flex; align-items: center; gap: 10px; padding: 10px 12px;
      border-radius: 8px; color: var(--text-secondary); margin-bottom: 4px;
      cursor: pointer; text-decoration: none; transition: all 0.15s; font-size: 14px;
    }
    .nav-item:hover { color: var(--text-primary); background: rgba(255,255,255,0.05); }
    .nav-item.active { color: var(--accent-blue); background: rgba(59,130,246,0.1); }
    .table-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
    .table-row:hover { background: var(--bg-elevated); }
    .ver-btn {
      background: transparent; color: #3b82f6;
      border: 1px solid rgba(59,130,246,0.3); border-radius: 6px;
      padding: 5px 12px; font-size: 13px; cursor: pointer; transition: all 0.15s;
      font-family: 'DM Sans', sans-serif;
    }
    .ver-btn:hover { background: rgba(59,130,246,0.1); }
    .btn-primary {
      background: var(--accent-blue); color: white; border: none; border-radius: 8px;
      padding: 10px 20px; font-family: 'DM Sans', sans-serif; font-weight: 500;
      cursor: pointer; transition: all 0.2s; font-size: 14px;
    }
    .btn-primary:hover { background: #2563eb; transform: translateY(-1px); }
    .btn-secondary {
      background: transparent; color: var(--text-secondary);
      border: 1px solid var(--border); border-radius: 8px;
      padding: 8px 14px; font-family: 'DM Sans', sans-serif;
      cursor: pointer; transition: all 0.2s; font-size: 13px;
    }
    .btn-secondary:hover { border-color: var(--accent-blue); color: var(--accent-blue); }
    .btn-danger {
      background: transparent; color: var(--text-secondary);
      border: 1px solid var(--border); border-radius: 8px;
      padding: 8px 14px; font-family: 'DM Sans', sans-serif;
      cursor: pointer; transition: all 0.2s; font-size: 13px;
    }
    .btn-danger:hover { border-color: rgba(239,68,68,0.4); color: #ef4444; }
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
          <span class="nav-item active">Facturas</span>
          <span class="nav-item" (click)="router.navigate(['/emisores'])">Emisores</span>
          <span class="nav-item" (click)="router.navigate(['/receptores'])">Receptores</span>
        </nav>

        <button (click)="logout()" class="btn-secondary" style="width:100%; text-align:center;">
          Cerrar sesión
        </button>
      </aside>

      <!-- Contenido principal -->
      <main style="margin-left:240px; flex:1; padding:32px;">

        <!-- Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <h1 style="font-family:'Syne',sans-serif; font-size:32px; font-weight:700; color:var(--text-primary);">
            Facturas
          </h1>
          <div style="display:flex; gap:10px;">
            <button (click)="mostrarModal = true" class="btn-secondary">Subir factura</button>
            <button (click)="procesarFacturas()" class="btn-primary">Procesar directorio</button>
          </div>
        </div>

        <!-- Filtros -->
        <div class="card" style="margin-bottom:24px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
            <button class="btn-secondary" (click)="mostrarFiltros = !mostrarFiltros"
              style="display:flex;align-items:center;gap:8px;font-size:14px">
              {{ mostrarFiltros ? 'Ocultar filtros' : 'Mostrar filtros' }}
              <span style="transition:transform 0.2s" [style.transform]="mostrarFiltros ? 'rotate(180deg)' : 'rotate(0deg)'">&#9660;</span>
            </button>
            <button class="btn-secondary" (click)="limpiarFiltros()"
              style="border-color:rgba(239,68,68,0.4);font-size:14px"
              [style.color]="'#ef4444'">
              Limpiar filtros
            </button>
          </div>
          @if (mostrarFiltros) {
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:24px;
                        background:var(--bg-elevated);border-radius:12px;border:1px solid var(--border);
                        animation:fadeInDown 0.2s ease">
              <div>
                <label style="display:block; color:var(--text-secondary); font-size:12px; margin-bottom:6px;">Emisor (CIF)</label>
                <input [(ngModel)]="filtroEmisor" placeholder="Ej: A12345678" style="width:100%;" />
              </div>
              <div>
                <label style="display:block; color:var(--text-secondary); font-size:12px; margin-bottom:6px;">Receptor (CIF)</label>
                <input [(ngModel)]="filtroReceptor" placeholder="Ej: B87654321" style="width:100%;" />
              </div>
              <div style="display:flex; align-items:flex-end; gap:8px;">
                <button (click)="filtrarPorEmisor()" class="btn-secondary">Emisor</button>
                <button (click)="filtrarPorReceptor()" class="btn-secondary">Receptor</button>
              </div>
              <div>
                <label style="display:block; color:var(--text-secondary); font-size:12px; margin-bottom:6px;">Fecha desde</label>
                <input [(ngModel)]="filtroDesde" type="date" style="width:100%;" />
              </div>
              <div>
                <label style="display:block; color:var(--text-secondary); font-size:12px; margin-bottom:6px;">Fecha hasta</label>
                <input [(ngModel)]="filtroHasta" type="date" style="width:100%;" />
              </div>
              <div style="display:flex; align-items:flex-end;">
                <button (click)="filtrarPorFecha()" class="btn-secondary">Filtrar fecha</button>
              </div>
              <div>
                <label style="display:block; color:var(--text-secondary); font-size:12px; margin-bottom:6px;">Importe mín.</label>
                <input [(ngModel)]="filtroMinImporte" type="number" style="width:100%;" />
              </div>
              <div>
                <label style="display:block; color:var(--text-secondary); font-size:12px; margin-bottom:6px;">Importe máx.</label>
                <input [(ngModel)]="filtroMaxImporte" type="number" style="width:100%;" />
              </div>
              <div style="display:flex; align-items:flex-end;">
                <button (click)="filtrarPorImporte()" class="btn-secondary">Filtrar importe</button>
              </div>
            </div>
          }
        </div>

        <!-- Tabla -->
        <div class="card" style="padding:0; overflow:hidden;">
          <div *ngIf="facturas.length > 0; else sinDatos">
            <table style="width:100%; border-collapse:collapse;">
              <thead>
                <tr>
                  <th>Nº Factura</th>
                  <th>Fecha</th>
                  <th>Emisor</th>
                  <th>Receptor</th>
                  <th>Base</th>
                  <th>IVA</th>
                  <th>Retención</th>
                  <th>Total</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let f of facturas" class="table-row">
                  <td style="color:var(--text-primary); font-weight:500;">{{ f.numeroFactura }}</td>
                  <td style="color:var(--text-secondary);">{{ f.fecha }}</td>
                  <td style="color:var(--text-primary);">{{ f.nombreEmisor }}</td>
                  <td style="color:var(--text-primary);">{{ f.nombreReceptor }}</td>
                  <td>
                    <span style="background:rgba(16,185,129,0.1); color:#10b981;
                                 border-radius:6px; padding:3px 8px; font-size:13px; font-weight:500;">
                      {{ f.baseImponible }} EUR
                    </span>
                  </td>
                  <td>
                    <span style="background:rgba(59,130,246,0.1); color:#3b82f6;
                                 border-radius:6px; padding:3px 8px; font-size:13px; font-weight:500;">
                      {{ f.iva }}%
                    </span>
                  </td>
                  <td style="color:var(--text-secondary);">{{ f.retencion }}%</td>
                  <td style="color: #f59e0b;
                             padding: 4px 10px;
                             font-weight: 600;">{{ calcularTotal(f) }} EUR</td>
                  <td>
                    <button (click)="verDetalle(f.id)" class="ver-btn">Ver</button>
                    <button (click)="eliminarFactura(f.id)"
                            style="background:transparent; color:#ef4444; border:1px solid rgba(239,68,68,0.3);
                                   border-radius:6px; padding:5px 12px; font-size:13px; cursor:pointer;
                                   transition:all 0.15s; font-family:'DM Sans',sans-serif; margin-left:6px;">
                      Eliminar
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div style="display:flex;align-items:center;justify-content:space-between;
                        padding:12px 16px;border-top:1px solid var(--border)">
              <span style="color:var(--text-secondary);font-size:14px">
                {{ totalElementos }} facturas en total
              </span>
              <div style="display:flex;align-items:center;gap:12px">
                <button class="btn-secondary" (click)="paginaAnterior()" [disabled]="paginaActual === 0"
                  style="padding:6px 14px;font-size:13px">Anterior</button>
                <span style="color:var(--text-primary);font-size:14px">
                  Pagina {{ paginaActual + 1 }} de {{ totalPaginas }}
                </span>
                <button class="btn-secondary" (click)="paginaSiguiente()" [disabled]="paginaActual >= totalPaginas - 1"
                  style="padding:6px 14px;font-size:13px">Siguiente</button>
              </div>
            </div>
          </div>
          <ng-template #sinDatos>
            <div style="padding:48px; text-align:center; color:var(--text-secondary);">
              <p>No hay facturas disponibles</p>
            </div>
          </ng-template>
        </div>

      </main>
    </div>

    @if (mostrarModal) {
      <div style="position:fixed;inset:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:1000" (click)="mostrarModal=false">
        <div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:16px;padding:40px;width:480px;max-width:90vw" (click)="$event.stopPropagation()">
          <h2 style="font-family:Syne,sans-serif;font-size:22px;margin-bottom:8px">Subir factura</h2>
          <p style="color:var(--text-secondary);margin-bottom:24px;font-size:14px">Formatos soportados: PDF, DOCX, JPG, PNG</p>
          <div style="border:2px dashed var(--border);border-radius:12px;padding:40px;text-align:center;cursor:pointer;transition:border-color 0.2s"
               (click)="fileInput.click()"
               (dragover)="$event.preventDefault()"
               (drop)="onDrop($event)">
            @if (ficheroSeleccionado) {
              <p style="color:var(--accent-blue);font-weight:500">{{ ficheroSeleccionado.name }}</p>
            } @else {
              <p style="color:var(--text-secondary)">Haz clic o arrastra un fichero aqui</p>
            }
          </div>
          <input #fileInput type="file" accept=".pdf,.docx,.jpg,.jpeg,.png" style="display:none" (change)="onFileSelected($event)">
          @if (mensajeUpload) {
            <p style="margin-top:16px;color:var(--accent-green)">{{ mensajeUpload }}</p>
          }
          <div style="display:flex;gap:12px;margin-top:24px;justify-content:flex-end">
            <button class="btn-secondary" (click)="mostrarModal=false">Cancelar</button>
            <button class="btn-primary" (click)="subirFactura()" [disabled]="!ficheroSeleccionado">Subir y procesar</button>
          </div>
        </div>
      </div>
    }
  `
})
export class FacturasListComponent implements OnInit {
  facturas: any[] = [];
  filtroEmisor = '';
  mostrarFiltros = false;
  mostrarModal = false;
  paginaActual = 0;
  tamanioPagina = 10;
  totalPaginas = 0;
  totalElementos = 0;
  ficheroSeleccionado: File | null = null;
  mensajeUpload = '';
  filtroReceptor = '';
  filtroDesde = '';
  filtroHasta = '';
  filtroMinImporte: number | null = null;
  filtroMaxImporte: number | null = null;

  columnas = ['numeroFactura', 'fecha', 'nombreEmisor', 'nombreReceptor', 'baseImponible', 'iva', 'retencion', 'acciones'];

  constructor(
    private facturaService: FacturaService,
    private authService: AuthService,
    public router: Router,
    private cdr: ChangeDetectorRef,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.cargarFacturas();
  }

  cargarFacturas(): void {
    this.facturaService.getAll(this.paginaActual, this.tamanioPagina).subscribe((data: any) => {
      this.facturas = [...data.content];
      this.totalPaginas = data.totalPages;
      this.totalElementos = data.totalElements;
      this.cdr.detectChanges();
    });
  }

  paginaAnterior(): void {
    if (this.paginaActual > 0) {
      this.paginaActual--;
      this.cargarFacturas();
    }
  }

  paginaSiguiente(): void {
    if (this.paginaActual < this.totalPaginas - 1) {
      this.paginaActual++;
      this.cargarFacturas();
    }
  }

  filtrarPorEmisor(): void {
    if (this.filtroEmisor) {
      this.facturaService.getByEmisor(this.filtroEmisor).subscribe(data => {
        this.facturas = [...data];
        this.cdr.detectChanges();
      });
    }
  }

  filtrarPorReceptor(): void {
    if (this.filtroReceptor) {
      this.facturaService.getByReceptor(this.filtroReceptor).subscribe(data => {
        this.facturas = [...data];
        this.cdr.detectChanges();
      });
    }
  }

  filtrarPorFecha(): void {
    if (this.filtroDesde && this.filtroHasta) {
      this.facturaService.getByFecha(this.filtroDesde, this.filtroHasta).subscribe(data => {
        this.facturas = [...data];
        this.cdr.detectChanges();
      });
    }
  }

  filtrarPorImporte(): void {
    if (this.filtroMinImporte !== null && this.filtroMaxImporte !== null) {
      this.facturaService.getByImporte(this.filtroMinImporte, this.filtroMaxImporte).subscribe(data => {
        this.facturas = [...data];
        this.cdr.detectChanges();
      });
    }
  }

  limpiarFiltros(): void {
    this.filtroEmisor = '';
    this.filtroReceptor = '';
    this.filtroDesde = '';
    this.filtroHasta = '';
    this.filtroMinImporte = null;
    this.filtroMaxImporte = null;
    this.cargarFacturas();
  }

  onFileSelected(event: any): void {
    this.ficheroSeleccionado = event.target.files[0];
  }

  onDrop(event: any): void {
    event.preventDefault();
    this.ficheroSeleccionado = event.dataTransfer.files[0];
  }

  subirFactura(): void {
    if (!this.ficheroSeleccionado) return;
    const formData = new FormData();
    formData.append('file', this.ficheroSeleccionado);
    this.http.post('http://localhost:8080/api/facturas/upload', formData, { responseType: 'text' })
      .subscribe({
        next: () => {
          this.mensajeUpload = 'Factura procesada correctamente';
          this.ficheroSeleccionado = null;
          setTimeout(() => {
            this.mostrarModal = false;
            this.mensajeUpload = '';
            this.cargarFacturas();
            this.cdr.detectChanges();
          }, 1500);
        },
        error: () => {
          this.mensajeUpload = 'Error al procesar la factura';
        }
      });
  }

  calcularTotal(f: any): number {
    const base = f.baseImponible || 0;
    const iva = base * (f.iva || 0) / 100;
    const retencion = base * (f.retencion || 0) / 100;
    return Math.round((base + iva - retencion) * 100) / 100;
  }

  procesarFacturas(): void {
    this.facturaService.procesarDirectorio().subscribe(() => {
      setTimeout(() => {
        this.cargarFacturas();
        this.cdr.detectChanges();
      }, 500);
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  eliminarFactura(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar esta factura?')) return;
    this.facturaService.delete(id).subscribe(() => {
      this.cargarFacturas();
      this.cdr.detectChanges();
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/facturas', id]);
  }
}
