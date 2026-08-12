import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent {
  usuario = {
    nombre: 'Carlos López',
    email: 'carlos@example.com',
    rol: 'Estudiante'
  };
}