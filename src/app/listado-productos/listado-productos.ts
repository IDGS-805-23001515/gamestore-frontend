import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Producto } from '../interfaces/producto';
import { ProductoService } from '../services/producto';

@Component({
  selector: 'app-listado-productos',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css',
})
export class ListadoProductos implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];

  textoBusqueda: string = '';
  categoriaSeleccionada: string = '';

  categorias: string[] = [];

  cargando: boolean = true;
  errorCarga: boolean = false;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos(): void {
    this.cargando = true;
    this.errorCarga = false;

    this.productoService.listaProductos().subscribe({
      next: (data) => {
        console.log('Productos recibidos:', data);

        this.productos = data;
        this.productosFiltrados = data;

        this.obtenerCategorias();

        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al obtener productos:', error);

        this.productos = [];
        this.productosFiltrados = [];

        this.errorCarga = true;
        this.cargando = false;
      },
    });
  }

  obtenerCategorias(): void {
    this.categorias = [
      ...new Set(
        this.productos
          .map((producto) => producto.categoria?.nombre)
          .filter((categoria): categoria is string => !!categoria),
      ),
    ];
  }

  filtrarProductos(): void {
    const busqueda = this.textoBusqueda.toLowerCase().trim();

    this.productosFiltrados = this.productos.filter((producto) => {
      const nombreProducto = producto.nombre?.toLowerCase() || '';
      const categoriaProducto = producto.categoria?.nombre || '';

      const coincideNombre = nombreProducto.includes(busqueda);

      const coincideCategoria =
        this.categoriaSeleccionada === '' || categoriaProducto === this.categoriaSeleccionada;

      return coincideNombre && coincideCategoria;
    });
  }

  limpiarFiltros(): void {
    this.textoBusqueda = '';
    this.categoriaSeleccionada = '';
    this.productosFiltrados = this.productos;
  }

  eliminarProducto(id: number): void {
    const confirmar = confirm('¿Deseas eliminar este producto?');

    if (!confirmar) {
      return;
    }

    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.productos = this.productos.filter((producto) => producto.idProducto !== id);

        this.productosFiltrados = this.productosFiltrados.filter(
          (producto) => producto.idProducto !== id,
        );

        this.obtenerCategorias();
      },
      error: (error) => {
        console.error('Error al eliminar producto:', error);
        alert('No se pudo eliminar el producto.');
      },
    });
  }
}
