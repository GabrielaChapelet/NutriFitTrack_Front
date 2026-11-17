export interface Supermercado {
  id: number;
  nombre: string;
}

export interface Alimento {
  id?: number;
  nombre: string;
  kcal: string | number;
  proteinas: string | number;
  hidratos: string | number;
  grasas: string | number;
  supermercado_id: number;
  supermercado?: string;
}