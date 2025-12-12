import { Routes } from '@angular/router';
import { CategoriaListComponent } from './features/categoria/categoria-list.component';
import { ProductoListComponent } from './features/producto/producto-list.component';
import { StockListComponent } from './features/stock/stock-list.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'categoria', component: CategoriaListComponent },
  { path: 'producto', component: ProductoListComponent },
  { path: 'stock', component: StockListComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];