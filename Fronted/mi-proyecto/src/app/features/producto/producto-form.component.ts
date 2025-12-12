import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ProductoService } from './producto.service';
import { CategoriaService } from '../categoria/categoria.service';
import { Producto } from '../../shared/models/producto.model';
import { Categoria } from '../../shared/models/categoria.model';

@Component({
  selector: 'app-producto-form',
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
    <h2 mat-dialog-title>{{ data?.id ? 'Editar' : 'Nuevo' }} Producto</h2>
    <form [formGroup]="form" (ngSubmit)="guardar()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Nombre</mat-label>
          <input matInput formControlName="nombre" required>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Descripción</mat-label>
          <textarea matInput formControlName="descripcion" rows="3"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Precio</mat-label>
          <input matInput type="number" formControlName="precio" required>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 10px;">
          <mat-label>Stock Actual</mat-label>
          <input matInput type="number" formControlName="stockActual" required>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%;">
          <mat-label>Categoría</mat-label>
          <mat-select formControlName="categoriaId" required>
            <mat-option *ngFor="let cat of categorias" [value]="cat.id">
              {{ cat.nombre }}
            </mat-option>
          </mat-select>
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="cerrar()">Cancelar</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Guardar</button>
      </mat-dialog-actions>
    </form>
  `
})
export class ProductoFormComponent implements OnInit {
  form: FormGroup;
  categorias: Categoria[] = [];

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private dialogRef: MatDialogRef<ProductoFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Producto
  ) {
    this.form = this.fb.group({
      nombre: [data?.nombre || '', Validators.required],
      descripcion: [data?.descripcion || '', Validators.required],
      precio: [data?.precio || 0, [Validators.required, Validators.min(0)]],
      stockActual: [data?.stockActual || 0, [Validators.required, Validators.min(0)]],
      categoriaId: [data?.categoria?.id || '', Validators.required]
    });
  }

  ngOnInit(): void {
    this.categoriaService.getAll().subscribe({
      next: (data) => this.categorias = data,
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  guardar() {
    if (this.form.valid) {
      const formValue = this.form.value;
      const producto: Producto = {
        nombre: formValue.nombre,
        descripcion: formValue.descripcion,
        precio: formValue.precio,
        stockActual: formValue.stockActual,
        categoria: { id: formValue.categoriaId, nombre: '' }
      };

      if (this.data?.id) {
        this.productoService.update(this.data.id, producto).subscribe({
          next: () => this.dialogRef.close(true),
          error: (err) => console.error('Error al actualizar', err)
        });
      } else {
        this.productoService.save(producto).subscribe({
          next: () => this.dialogRef.close(true),
          error: (err) => console.error('Error al guardar', err)
        });
      }
    }
  }

  cerrar() {
    this.dialogRef.close();
  }
}