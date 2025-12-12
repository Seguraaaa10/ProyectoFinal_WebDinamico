import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { StockService } from './stock.service';
import { ProductoService } from '../producto/producto.service';
import { Stock } from '../../shared/models/stock.model';
import { Producto } from '../../shared/models/producto.model';

@Component({
  selector: 'app-stock-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar' : 'Nuevo' }} Movimiento de Stock</h2>
    <form [formGroup]="form" (ngSubmit)="guardar()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Producto</mat-label>
          <mat-select formControlName="productoId" required>
            <mat-option *ngFor="let prod of productos" [value]="prod.id">
              {{ prod.nombre }}
            </mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Tipo</mat-label>
          <mat-select formControlName="tipo" required>
            <mat-option value="COMPRA">Compra</mat-option>
            <mat-option value="VENTA">Venta</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Cantidad</mat-label>
          <input matInput type="number" formControlName="cantidad" required>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Fecha</mat-label>
          <input matInput type="date" formControlName="fecha" required>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%;">
          <mat-label>Descripción</mat-label>
          <textarea matInput formControlName="descripcion" rows="3"></textarea>
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="cerrar()">Cancelar</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Guardar</button>
      </mat-dialog-actions>
    </form>
  `
})
export class StockFormComponent implements OnInit {
  form: FormGroup;
  productos: Producto[] = [];

  constructor(
    private fb: FormBuilder,
    private stockService: StockService,
    private productoService: ProductoService,
    private dialogRef: MatDialogRef<StockFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Stock
  ) {
    this.form = this.fb.group({
      productoId: [data?.producto?.id || '', Validators.required],
      tipo: [data?.tipo || '', Validators.required],
      cantidad: [data?.cantidad || 0, [Validators.required, Validators.min(1)]],
      fecha: [data?.fecha || '', Validators.required],
      descripcion: [data?.descripcion || '']
    });
  }

  ngOnInit(): void {
    this.productoService.getAll().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  guardar() {
    if (this.form.valid) {
      const formValue = this.form.value;
      const stock: Stock = {
        cantidad: formValue.cantidad,
        tipo: formValue.tipo,
        fecha: formValue.fecha,
        descripcion: formValue.descripcion,
        producto: { id: formValue.productoId } as Producto
      };

      this.stockService.save(stock).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error('Error al guardar', err)
      });
    }
  }

  cerrar() {
    this.dialogRef.close();
  }
}