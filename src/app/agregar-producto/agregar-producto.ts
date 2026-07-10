import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Producto } from '../interfaces/producto';
import { ProductoService } from '../services/producto';

@Component({
  selector: 'app-agregar-producto',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './agregar-producto.html',
  styleUrl: './agregar-producto.css',
})
export class AgregarProducto implements OnInit {
  producto: Producto = {
    idProducto: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
    idCategoria: 1,
  };

  idProducto: number = 0;
  modoEdicion: boolean = false;

  constructor(
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.idProducto = Number(id);
      this.modoEdicion = true;
      this.obtenerProducto();
    }
  }

  obtenerProducto(): void {
    console.log('ID recibido para editar:', this.idProducto);

    this.productoService.obtenerProducto(this.idProducto).subscribe({
      next: (data) => {
        console.log('Producto obtenido:', data);
        this.producto = data;
      },
      error: (error) => {
        console.error('Error al obtener producto:', error);
        alert('No se pudo cargar el producto.');
      },
    });
  }

  guardarProducto(): void {
    if (this.modoEdicion) {
      this.productoService.modificarProducto(this.idProducto, this.producto).subscribe({
        next: () => {
          alert('Producto modificado correctamente.');
          this.router.navigate(['/productos']);
        },
        error: (error) => {
          console.error('Error al modificar producto:', error);
          alert('No se pudo modificar el producto.');
        },
      });
    } else {
      this.productoService.agregarProducto(this.producto).subscribe({
        next: () => {
          alert('Producto agregado correctamente.');
          this.router.navigate(['/productos']);
        },
        error: (error) => {
          console.error('Error al agregar producto:', error);
          alert('No se pudo agregar el producto.');
        },
      });
    }
  }
}
