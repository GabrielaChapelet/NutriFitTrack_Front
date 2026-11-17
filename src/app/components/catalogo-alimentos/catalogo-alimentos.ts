import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlimentoService } from '../../services/alimento.service';
import { Alimento } from '../../models/alimento.model';

@Component({
  selector: 'app-catalogo-alimentos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo-alimentos.html',
  styleUrl: './catalogo-alimentos.css'
})
export class CatalogoAlimentosComponent implements OnInit {
  private alimentoService = inject(AlimentoService);

  alimentos: Alimento[] = [];
  cargando: boolean = true;
  error: string = '';

  ngOnInit(): void {
    this.cargarAlimentos();
  }

  cargarAlimentos(): void {
    this.alimentoService.getAlimentos().subscribe({
      next: (datos) => {
        this.alimentos = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener alimentos:', err);
        this.error = 'No se pudo conectar con el servidor. Verifica que el backend esté encendido.';
        this.cargando = false;
      }
    });
  }
}