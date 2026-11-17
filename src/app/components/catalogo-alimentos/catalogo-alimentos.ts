import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlimentoService } from '../../services/alimento.service';
import { Alimento, Supermercado } from '../../models/alimento.model';

@Component({
  selector: 'app-catalogo-alimentos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo-alimentos.html',
  styleUrl: './catalogo-alimentos.css'
})
export class CatalogoAlimentosComponent implements OnInit {
  private alimentoService = inject(AlimentoService);

  alimentos: Alimento[] = [];
  alimentosFiltrados: Alimento[] = [];
  supermercados: Supermercado[] = [];

  terminoBusqueda: string = '';
  supermercadoSeleccionado: string = '';

  cargando: boolean = true;
  error: string = '';

  ngOnInit(): void {
    this.cargarSupermercados();
    this.cargarAlimentos();
  }

  cargarSupermercados(): void {
    this.alimentoService.getSupermercados().subscribe({
      next: (datos) => {
        this.supermercados = datos;
      },
      error: (err) => {
        console.error('Error al cargar los supermercados:', err);
      }
    });
  }

  cargarAlimentos(): void {
    this.cargando = true;
    this.alimentoService.getAlimentos().subscribe({
      next: (datos) => {
        this.alimentos = datos;
        this.alimentosFiltrados = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar alimentos:', err);
        this.error = 'No se pudo conectar con el servidor de NutriFit Track.';
        this.cargando = false;
      }
    });
  }

  filtrarAlimentos(): void {
    const texto = this.terminoBusqueda.trim().toLowerCase();
    const superId = this.supermercadoSeleccionado ? Number(this.supermercadoSeleccionado) : null;

    this.alimentosFiltrados = this.alimentos.filter((alimento) => {
      const coincideNombre = !texto || alimento.nombre.toLowerCase().includes(texto);
      const coincideSuper = !superId || alimento.supermercado_id === superId;
      return coincideNombre && coincideSuper;
    });
  }

  limpiarFiltros(): void {
    this.terminoBusqueda = '';
    this.supermercadoSeleccionado = '';
    this.alimentosFiltrados = [...this.alimentos];
  }
}