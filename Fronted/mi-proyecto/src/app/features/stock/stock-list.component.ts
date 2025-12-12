import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { StockService } from './stock.service';
import { Stock } from '../../shared/models/stock.model';
import { StockFormComponent } from './stock-form.component';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatPaginatorModule],
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {
  stocks: Stock[] = [];
  stocksPaginados: Stock[] = [];
  displayedColumns: string[] = ['id', 'producto', 'tipo', 'cantidad', 'fecha', 'descripcion', 'acciones'];

  pageSize = 5;
  pageIndex = 0;
  totalItems = 0;

  constructor(
    private stockService: StockService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarStock();
  }

  cargarStock() {
    this.stockService.getAll().subscribe({
      next: (data) => {
        this.stocks = data;
        this.totalItems = data.length;
        this.actualizarPaginacion();
      },
      error: (err) => console.error('Error al cargar stock', err)
    });
  }

  actualizarPaginacion() {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.stocksPaginados = this.stocks.slice(startIndex, endIndex);
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
    this.actualizarPaginacion();
  }

  openForm(stock?: Stock) {
    const dialogRef = this.dialog.open(StockFormComponent, {
      width: '500px',
      data: stock
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarStock();
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este registro de stock?')) {
      this.stockService.delete(id).subscribe({
        next: () => this.cargarStock(),
        error: (err) => console.error('Error al eliminar', err)
      });
    }
  }
}