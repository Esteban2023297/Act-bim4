import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // Control de vistas: 'login', 'register' o 'welcome'
  currentView: 'login' | 'register' | 'welcome' = 'login';

  // Datos para el formulario de Login
  loginEmail: string = '';
  loginPass: string = '';

  // Datos para el formulario de Registro
  regName: string = '';
  regEmail: string = '';
  regPass: string = '';

  // Usuario actual conectado
  loggedUser: string = '';

  // Simulación de una base de datos local para guardar los registros
  usersDatabase: { name: string; email: string; pass: string }[] = [];

  // Método para Iniciar Sesión
  onLogin() {
    if (!this.loginEmail || !this.loginPass) {
      alert('Por favor completa todos los campos.');
      return;
    }

    // Buscamos si el usuario existe en nuestra lista simulada
    const foundUser = this.usersDatabase.find(
      u => u.email === this.loginEmail && u.pass === this.loginPass
    );

    // Permitimos acceso si coincide con el registro o si es una cuenta de prueba rápida
    if (foundUser || (this.loginEmail === 'admin@admin.com' && this.loginPass === '123456')) {
      this.loggedUser = foundUser ? foundUser.name : this.loginEmail;
      this.currentView = 'welcome';
    } else {
      alert('Correo o contraseña incorrectos. Si no tienes cuenta, regístrate primero.');
    }
  }

  // Método para Registrarse
  onRegister() {
    if (!this.regName || !this.regEmail || !this.regPass) {
      alert('Por favor completa todos los campos para registrarte.');
      return;
    }

    // Verificamos si el correo ya está registrado
    const existingUser = this.usersDatabase.find(u => u.email === this.regEmail);
    if (existingUser) {
      alert('Este correo ya está registrado. Intenta iniciar sesión.');
      return;
    }

    // Guardamos el nuevo usuario en la lista
    this.usersDatabase.push({
      name: this.regName,
      email: this.regEmail,
      pass: this.regPass
    });

    alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
    this.currentView = 'login';
    
    // Limpiamos los campos
    this.regName = '';
    this.regEmail = '';
    this.regPass = '';
  }

  // Método para Cerrar Sesión
  logout() {
    this.loggedUser = '';
    this.loginEmail = '';
    this.loginPass = '';
    this.currentView = 'login';
  }
}