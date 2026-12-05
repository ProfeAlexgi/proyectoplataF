import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Usuario {
  nombre: string;
  correo: string;
  telefono: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  pestanaActiva: string = 'registros';

  usuarios: Usuario[] = [
    { nombre: 'María Pérez', correo: 'maria@gmail.com', telefono: '3101234567' },
    { nombre: 'Juan Gómez', correo: 'juan@gmail.com', telefono: '3107654321' }
  ];

  nuevoNombre: string = '';
  nuevoCorreo: string = '';
  nuevoTelefono: string = '';
  mensajeError: string = '';

  cambiarPestana(pestana: string) {
    this.pestanaActiva = pestana;
    this.mensajeError = '';
  }

  guardarUsuario() {
    this.mensajeError = '';

    if (!this.nuevoNombre || !this.nuevoCorreo || !this.nuevoTelefono) {
      this.mensajeError = 'Todos los campos son obligatorios';
      return;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(this.nuevoCorreo)) {
      this.mensajeError = 'Ingresa un correo válido';
      return;
    }

    this.usuarios.push({
      nombre: this.nuevoNombre,
      correo: this.nuevoCorreo,
      telefono: this.nuevoTelefono
    });

    this.nuevoNombre = '';
    this.nuevoCorreo = '';
    this.nuevoTelefono = '';
    this.pestanaActiva = 'registros';
  }
}