import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent {
  usuario = {
    nombre: 'Esteban Maldonado',
    email: 'esteban@gmail.com',
    rol: 'Estudiante'
  };
}