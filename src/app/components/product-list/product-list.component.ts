import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 1. Importar CommonModule

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule], // 2. Agregarlo aquí
  templateUrl: './product-list.component.html'
})
export class ProductListComponent {
  productos = [
    { id: 1, nombre: 'Laptop Gamer', precio: 1200, disponible: true },
    { id: 2, nombre: 'Teclado Mecánico', precio: 85, disponible: true },
    { id: 3, nombre: 'Mouse Inalámbrico', precio: 45, disponible: false }
  ];
}