import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CategoriaService } from './categoria.service';
import { Categoria } from '../../shared/models/categoria.model';
import { CategoriaFormComponent } from './categoria-form.component';

@Component({
  selector: 'app-categoria-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './categoria-list.component.html',
  styleUrls: ['./categoria-list.component.css']
})
export class CategoriaListComponent implements OnInit {
  categorias: Categoria[] = [];
  displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'acciones'];
  page = 0;
  size = 5;
  totalPages = 0;

  constructor(
    private categoriaService: CategoriaService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage() {
    this.categoriaService.getPaginado(this.page, this.size).subscribe({
      next: (data) => {
        this.categorias = data.content;
        this.totalPages = data.totalPages;
      },
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  siguiente() {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadPage();
    }
  }

  anterior() {
    if (this.page > 0) {
      this.page--;
      this.loadPage();
    }
  }

  openForm(categoria?: Categoria) {
    const dialogRef = this.dialog.open(CategoriaFormComponent, {
      width: '500px',
      data: categoria
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadPage();
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar esta categoría?')) {
      this.categoriaService.delete(id).subscribe({
        next: () => this.loadPage(),
        error: (err) => console.error('Error al eliminar', err)
      });
    }
  }
}