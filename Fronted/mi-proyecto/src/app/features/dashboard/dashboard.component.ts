import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ProductoService } from '../producto/producto.service';
import { CategoriaService } from '../categoria/categoria.service';
import { Producto } from '../../shared/models/producto.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalProductos = 0;
  totalCategorias = 0;
  productosBajoStock: Producto[] = [];
  
  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  daysInMonth: number[] = [];
  firstDayOfMonth = 0;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit(): void {
    this.cargarMetricas();
    this.generateCalendar();
  }

  cargarMetricas() {
    this.productoService.getAll().subscribe({
      next: (productos) => {
        this.totalProductos = productos.length;
        this.productosBajoStock = productos.filter(p => p.stockActual < 10);
      }
    });

    this.categoriaService.getAll().subscribe({
      next: (categorias) => {
        this.totalCategorias = categorias.length;
      }
    });
  }

  generateCalendar() {
    const daysInCurrentMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    this.daysInMonth = Array.from({length: daysInCurrentMonth}, (_, i) => i + 1);
    this.firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1).getDay();
  }

  isToday(day: number): boolean {
    const today = new Date();
    return day === today.getDate() && 
           this.currentMonth === today.getMonth() && 
           this.currentYear === today.getFullYear();
  }

  previousMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
  }
}