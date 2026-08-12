import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 1. Importar CommonModule

@Component({
  selector: 'app-body',
  standalone: true,
  imports: [CommonModule], // 2. Agregar a los imports del componente
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.scss']
})
export class BodyComponent {
  productos = [
    { id: 101, nombre: 'Laptop Gaming', precio: 1200 },
    { id: 102, nombre: 'Teclado Mecánico', precio: 80 },
    { id: 103, nombre: 'Monitor 4K', precio: 350 }
  ];
}