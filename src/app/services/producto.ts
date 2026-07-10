import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../interfaces/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private apiUrl = 'https://localhost:7174/api/Productos';

  constructor(private http: HttpClient) {}

  listaProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/ListaProductos`);
  }

  obtenerProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/ObtenerProducto/${id}`);
  }

  agregarProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(`${this.apiUrl}/AgregarProducto`, producto);
  }

  modificarProducto(id: number, producto: Producto): Observable<string> {
    return this.http.put(`${this.apiUrl}/ModificarProducto/${id}`, producto, {
      responseType: 'text',
    });
  }

  eliminarProducto(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/EliminarProducto/${id}`, {
      responseType: 'text',
    });
  }
}
