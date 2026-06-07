import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FacturaService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/facturas?page=${page}&size=${size}`);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/facturas/${id}`);
  }

  getByEmisor(cif: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/facturas/emisor/${cif}`);
  }

  getByReceptor(cif: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/facturas/receptor/${cif}`);
  }

  getByFecha(desde: string, hasta: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/facturas/fecha?desde=${desde}&hasta=${hasta}`);
  }

  getByImporte(min: number, max: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/facturas/importe?min=${min}&max=${max}`);
  }

  procesarDirectorio(): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/facturas/procesar`, {});
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/facturas/${id}`);
  }

  getEmisor(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/emisores`);
  }

  getReceptor(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/receptores`);
  }
}