export interface Supermercado {
  id_supermercado: number;
  nombre: string;
}

export interface Alimento {
  id_alimento?: number;
  nombre: string;
  marca?: string;
  calorias_100g: number;
  proteinas_100g: number;
  carbohidratos_100g: number;
  grasas_100g: number;
  id_supermercado: number;
  supermercado_nombre?: string;
}