import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { FacturasListComponent } from './features/facturas/facturas-list/facturas-list.component';
import { FacturaDetailComponent } from './features/facturas/factura-detail/factura-detail.component';
import { EmisoresListComponent } from './features/emisores/emisores-list.component';
import { ReceptoresListComponent } from './features/receptores/receptores-list.component';
import { FacturaUploadComponent } from './features/facturas/factura-upload/factura-upload.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'facturas', component: FacturasListComponent },
  { path: 'facturas/:id', component: FacturaDetailComponent },
  { path: 'emisores', component: EmisoresListComponent },
  { path: 'receptores', component: ReceptoresListComponent },
  { path: 'upload', component: FacturaUploadComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];