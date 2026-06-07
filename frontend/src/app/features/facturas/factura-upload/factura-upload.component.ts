import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-factura-upload',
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
    .btn-primary {
      background: var(--accent-blue); color: white; border: none; border-radius: 8px;
      padding: 10px 20px; font-family: 'DM Sans', sans-serif; font-weight: 500;
      cursor: pointer; transition: all 0.2s; font-size: 14px;
    }
    .btn-primary:hover { background: #2563eb; transform: translateY(-1px); }
    .drop-zone {
      border: 2px dashed var(--border); background: var(--bg-elevated);
      border-radius: 12px; height: 200px;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      cursor: pointer; transition: all 0.2s; gap: 12px;
    }
    .drop-zone:hover, .drop-zone.drag-over {
      border-color: var(--accent-blue); background: rgba(59,130,246,0.05);
    }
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
          <span class="nav-item" (click)="router.navigate(['/receptores'])">Receptores</span>
          <span class="nav-item active">Subir factura</span>
        </nav>
        <button (click)="router.navigate(['/login'])" class="btn-secondary" style="width:100%; text-align:center;">
          Cerrar sesión
        </button>
      </aside>

      <!-- Contenido principal -->
      <main style="margin-left:240px; flex:1; padding:32px;">

        <div style="margin-bottom:32px;">
          <h1 style="font-family:'Syne',sans-serif; font-size:32px; font-weight:700; color:var(--text-primary);">
            Subir factura
          </h1>
          <p style="color:var(--text-secondary); margin-top:8px; font-size:14px;">
            Sube un fichero de factura para procesarlo automáticamente.
          </p>
        </div>

        <div class="card" style="max-width:600px;">

          <!-- Zona drag & drop -->
          <div *ngIf="!exito">
            <div class="drop-zone" [class.drag-over]="isDragOver"
                 (click)="fileInput.click()"
                 (dragover)="onDragOver($event)"
                 (dragleave)="isDragOver = false"
                 (drop)="onDrop($event)">
              <div style="font-size:40px; color:var(--text-secondary); line-height:1;">&#8679;</div>
              <div style="color:var(--text-primary); font-weight:500; font-size:15px;">
                Arrastra el fichero aquí o haz clic para seleccionar
              </div>
              <div style="color:var(--text-secondary); font-size:13px;">
                PDF, DOCX, JPG, JPEG, PNG — máx. 10 MB
              </div>
            </div>

            <input #fileInput type="file" accept=".pdf,.docx,.jpg,.jpeg,.png"
                   style="display:none;" (change)="onFileSelected($event)" />

            <!-- Fichero seleccionado -->
            <div *ngIf="ficheroSeleccionado" style="margin-top:16px; padding:12px 16px;
                  background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.2);
                  border-radius:8px; display:flex; align-items:center; justify-content:space-between;">
              <span style="color:var(--text-primary); font-size:14px;">{{ ficheroSeleccionado.name }}</span>
              <span style="color:var(--text-secondary); font-size:12px;">
                {{ (ficheroSeleccionado.size / 1024 / 1024).toFixed(2) }} MB
              </span>
            </div>

            <!-- Error -->
            <div *ngIf="errorMsg" style="margin-top:12px; padding:10px 14px;
                  background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3);
                  border-radius:8px; color:#ef4444; font-size:14px;">
              {{ errorMsg }}
            </div>

            <!-- Botón subir -->
            <div style="margin-top:24px; display:flex; justify-content:flex-end;">
              <button class="btn-primary" (click)="subirFichero()"
                      [disabled]="!ficheroSeleccionado || cargando"
                      [style.opacity]="(!ficheroSeleccionado || cargando) ? '0.5' : '1'"
                      [style.cursor]="(!ficheroSeleccionado || cargando) ? 'not-allowed' : 'pointer'">
                {{ cargando ? 'Procesando...' : 'Subir y procesar' }}
              </button>
            </div>
          </div>

          <!-- Mensaje de exito -->
          <div *ngIf="exito" style="text-align:center; padding:24px 0;">
            <div style="width:56px; height:56px; background:rgba(16,185,129,0.1);
                         border:1px solid rgba(16,185,129,0.3); border-radius:50%;
                         display:flex; align-items:center; justify-content:center;
                         margin:0 auto 16px; font-size:24px; color:#10b981;">
              &#10003;
            </div>
            <h2 style="font-family:'Syne',sans-serif; font-size:20px; color:var(--text-primary); margin-bottom:8px;">
              Factura procesada correctamente
            </h2>
            <p style="color:var(--text-secondary); font-size:14px; margin-bottom:24px;">
              El fichero ha sido analizado y guardado en el sistema.
            </p>
            <div style="display:flex; gap:12px; justify-content:center;">
              <button class="btn-primary" (click)="router.navigate(['/facturas'])">Ver facturas</button>
              <button class="btn-secondary" (click)="reiniciar()">Subir otro</button>
            </div>
          </div>

        </div>
      </main>
    </div>
  `
})
export class FacturaUploadComponent {
  isDragOver = false;
  ficheroSeleccionado: File | null = null;
  cargando = false;
  exito = false;
  errorMsg = '';

  constructor(private http: HttpClient, public router: Router) {}

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    const file = event.dataTransfer?.files[0];
    if (file) this.ficheroSeleccionado = file;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) this.ficheroSeleccionado = input.files[0];
  }

  subirFichero(): void {
    if (!this.ficheroSeleccionado) return;
    this.cargando = true;
    this.errorMsg = '';
    const formData = new FormData();
    formData.append('file', this.ficheroSeleccionado);
    this.http.post('http://localhost:8080/api/facturas/upload', formData, { responseType: 'text' })
      .subscribe({
        next: () => {
          this.cargando = false;
          this.exito = true;
        },
        error: () => {
          this.cargando = false;
          this.errorMsg = 'Error al procesar el fichero. Comprueba que el formato es correcto.';
        }
      });
  }

  reiniciar(): void {
    this.ficheroSeleccionado = null;
    this.exito = false;
    this.errorMsg = '';
  }
}
