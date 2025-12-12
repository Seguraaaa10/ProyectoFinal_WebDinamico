import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ProductoService } from './producto.service';
import { CategoriaService } from '../categoria/categoria.service';
import { Producto } from '../../shared/models/producto.model';
import { Categoria } from '../../shared/models/categoria.model';
import { ProductoFormComponent } from './producto-form.component';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatPaginatorModule
  ],
  templateUrl: './producto-list.component.html',
  styleUrls: ['./producto-list.component.css']
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  productosPaginados: Producto[] = [];
  categorias: Categoria[] = [];
  displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'precio', 'stockActual', 'categoria', 'acciones'];
  
  filtro: string = '';
  categoriaFiltro: number | null = null;
  precioMin: number | null = null;
  precioMax: number | null = null;
  stockBajo: boolean = false;

  pageSize = 5;
  pageIndex = 0;
  totalItems = 0;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCategorias();
  }

  cargarProductos() {
    this.productoService.getAll().subscribe({
      next: (data) => {
        this.productos = data;
        this.aplicarFiltros();
      },
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  cargarCategorias() {
    this.categoriaService.getAll().subscribe({
      next: (data) => this.categorias = data,
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  aplicarFiltros() {
    this.productosFiltrados = this.productos.filter(p => {
      const coincideTexto = !this.filtro || 
        p.nombre.toLowerCase().includes(this.filtro.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(this.filtro.toLowerCase()) ||
        p.categoria?.nombre.toLowerCase().includes(this.filtro.toLowerCase());

      const coincideCategoria = !this.categoriaFiltro || p.categoria?.id === this.categoriaFiltro;

      const coincidePrecio = 
        (this.precioMin === null || p.precio >= this.precioMin) &&
        (this.precioMax === null || p.precio <= this.precioMax);

      const coincideStock = !this.stockBajo || p.stockActual < 10;

      return coincideTexto && coincideCategoria && coincidePrecio && coincideStock;
    });

    this.totalItems = this.productosFiltrados.length;
    this.pageIndex = 0;
    this.actualizarPaginacion();
  }

  actualizarPaginacion() {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.productosPaginados = this.productosFiltrados.slice(startIndex, endIndex);
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
    this.actualizarPaginacion();
  }

  limpiarFiltros() {
    this.filtro = '';
    this.categoriaFiltro = null;
    this.precioMin = null;
    this.precioMax = null;
    this.stockBajo = false;
    this.aplicarFiltros();
  }

  openForm(producto?: Producto) {
    const dialogRef = this.dialog.open(ProductoFormComponent, {
      width: '500px',
      data: producto
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarProductos();
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este producto?')) {
      this.productoService.delete(id).subscribe({
        next: () => this.cargarProductos(),
        error: (err) => console.error('Error al eliminar', err)
      });
    }
  }
}