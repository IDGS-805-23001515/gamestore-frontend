import { Routes } from '@angular/router';
import { AgregarProducto } from './agregar-producto/agregar-producto';
import { ListadoProductos } from './listado-productos/listado-productos';
import { PaginaInicio } from './pagina-inicio/pagina-inicio';

export const routes: Routes = [
  { path: '', component: PaginaInicio },
  { path: 'productos', component: ListadoProductos },
  { path: 'agregar-producto', component: AgregarProducto },
  { path: 'editar-producto/:id', component: AgregarProducto },
  { path: '**', redirectTo: '' },
];
