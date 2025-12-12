import { Producto } from './producto.model';

export interface Stock {
  id?: number;
  cantidad: number;
  tipo: string;
  fecha: string;
  descripcion: string;
  producto: Producto;
}