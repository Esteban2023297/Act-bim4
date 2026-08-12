import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent { // <--- Agrega 'export' aquí
  tituloSitio = 'Mi Proyecto Angular';
  usuarioLogueado = 'Carlos Pérez';
}