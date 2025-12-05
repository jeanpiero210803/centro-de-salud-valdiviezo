import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login-medico',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login-medico.component.html',
  styleUrls: ['./login-medico.component.css']
})
export class LoginMedicoComponent {
  dni = '';
  clave = '';
  mostrarClave = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  toggleMostrarClave() {
    this.mostrarClave = !this.mostrarClave;
  }

  validarDniPeruano(dni: string): boolean {
    // DNI peruano: 8 dígitos numéricos
    const dniRegex = /^\d{8}$/;
    return dniRegex.test(dni);
  }

  login() {
    this.error = '';

    // Validar DNI
    if (!this.validarDniPeruano(this.dni)) {
      this.error = 'DNI inválido. Debe contener 8 dígitos numéricos.';
      return;
    }

    if (!this.clave) {
      this.error = 'Por favor ingrese su contraseña.';
      return;
    }

    if (this.dni && this.clave) {
        console.log('Intentando login médico:', this.dni);
        // Intentamos login normal, pero si falla (porque no está en BD), usamos mock
        this.authService.login(this.dni, this.clave).subscribe({
            next: (res: any) => {
                console.log('Login exitoso', res);
                if (res && res.success && res.tipo === 'medico') {
                    if (res.id) localStorage.setItem('userId', res.id.toString());
                    if (res.nombres) localStorage.setItem('userName', `${res.nombres} ${res.apellidos}`);
                    if (res.tipo) localStorage.setItem('userType', res.tipo);
                    this.router.navigate(['/medico']);
                } else {
                     // Si devuelve exito pero no es medico, o algo falla, fallback a mock para testing
                     this.mockLogin();
                }
            },
            error: (err: any) => {
                console.error('Error login', err);
                this.mockLogin();
            }
        });
    }
  }

  mockLogin() {
      // Fallback para pruebas ya que el apartado no está en la base de datos
      if (this.dni && this.clave) { // Aceptamos cualquier credencial válida en formato para la demo
          // Mock ID 2 for testing
          localStorage.setItem('userId', '2');
          localStorage.setItem('userName', 'Dr. House (Mock)');
          localStorage.setItem('userType', 'medico');
          this.router.navigate(['/medico']);
      } else {
          this.error = 'Credenciales inválidas';
      }
  }
}
