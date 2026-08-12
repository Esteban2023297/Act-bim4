import { Component } from '@angular/core';

@Component({
  selector: 'app-api-status',
  templateUrl: './api-status.component.html'
})
export class ApiStatusComponent {
  backendUrl: string = 'http://localhost:3000/api';
  conectado: boolean = true;
}