import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alimento, Supermercado } from '../models/alimento.model';

@Injectable({
  providedIn: 'root'
})
export class AlimentoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/alimentos';

  getAlimentos(): Observable<Alimento[]> {
    return this.http.get<Alimento[]>(this.apiUrl);
  }

  getSupermercados(): Observable<Supermercado[]> {
    return this.http.get<Supermercado[]>(`${this.apiUrl}/supermercados`);
  }

  getAlimentoById(id: number): Observable<Alimento> {
    return this.http.get<Alimento>(`${this.apiUrl}/${id}`);
  }
}
