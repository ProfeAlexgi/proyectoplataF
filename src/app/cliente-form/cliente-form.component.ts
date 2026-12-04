import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Cliente {
  id: number | string;
  nombre: string;
  apellido: string;
  cedula: string;
  email: string;
  telefono: string;
  sexo: string;
  direccion: string;
  fechaNacimiento: string;
}

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cliente-form.component.html',
  styleUrls: ['./cliente-form.component.css']
})
export class ClienteFormComponent {
  clienteForm: FormGroup;
  private http = inject(HttpClient);
  isSubmitting = false;
  successMessage = false;
  pestanaActiva = 'registros';
  buscador = '';

  readonly registrosIniciales: Cliente[] = [
    { id: 'ejemplo-1', nombre: 'Ana', apellido: 'Perez', cedula: '10203040', email: 'ana@mail.com', telefono: '3001112233', sexo: 'F', direccion: 'Calle 10 # 1-20', fechaNacimiento: '1995-03-12' },
    { id: 'ejemplo-2', nombre: 'Carlos', apellido: 'Lopez', cedula: '20304050', email: 'carlos@mail.com', telefono: '3012223344', sexo: 'M', direccion: 'Carrera 20 # 4-15', fechaNacimiento: '1992-07-23' },
    { id: 'ejemplo-3', nombre: 'Laura', apellido: 'Gomez', cedula: '30405060', email: 'laura@mail.com', telefono: '3023334455', sexo: 'F', direccion: 'Avenida 5 # 8-30', fechaNacimiento: '1998-11-02' },
    { id: 'ejemplo-4', nombre: 'Javier', apellido: 'Ruiz', cedula: '40506070', email: 'javier@mail.com', telefono: '3034445566', sexo: 'M', direccion: 'Calle 30 # 12-10', fechaNacimiento: '1990-01-18' },
    { id: 'ejemplo-5', nombre: 'Sofia', apellido: 'Martinez', cedula: '50607080', email: 'sofia@mail.com', telefono: '3045556677', sexo: 'O', direccion: 'Carrera 45 # 22-18', fechaNacimiento: '2000-05-30' }
  ];

  clientes: Cliente[] = [...this.registrosIniciales];
  private readonly backendUrl = 'http://localhost:3000/api/clientes';

  constructor(private fb: FormBuilder, private router: Router) {
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      cedula: ['', Validators.required],
      direccion: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      sexo: ['', Validators.required],
      fechaNacimiento: ['', Validators.required]
    });
    this.cargarClientes();
  }

  mostrarPestana(pestana: 'registros' | 'nuevo') {
    this.pestanaActiva = pestana;
  }

  cargarClientes() {
    this.http.get<any[]>(this.backendUrl).subscribe({
      next: (filas) => {
        const deLaBd: Cliente[] = filas.map((f) => ({
          id: f.id,
          nombre: f.nombre,
          apellido: f.apellido,
          cedula: f.cedula,
          email: f.email,
          telefono: f.telefono,
          sexo: f.sexo,
          direccion: f.direccion,
          fechaNacimiento: f.fecha_nacimiento || ''
        }));
        this.clientes = [...this.registrosIniciales, ...deLaBd];
      },
      error: () => {
        this.clientes = [...this.registrosIniciales];
      }
    });
  }

  get clientesFiltrados(): Cliente[] {
    const texto = this.buscador.trim().toLowerCase();
    if (!texto) return this.clientes;
    return this.clientes.filter((cliente) =>
      Object.values(cliente).some((valor) =>
        String(valor ?? '').toLowerCase().includes(texto)
      )
    );
  }

  eliminarCliente(cliente: Cliente) {
    if (!window.confirm(`¿Eliminar a ${cliente.nombre} ${cliente.apellido}?`)) return;

    if (typeof cliente.id === 'number') {
      this.http.delete(`${this.backendUrl}/${cliente.id}`).subscribe({
        next: () => this.clientes = this.clientes.filter((item) => item.id !== cliente.id),
        error: () => alert('No se pudo eliminar el cliente.')
      });
      return;
    }
    this.clientes = this.clientes.filter((item) => item.id !== cliente.id);
  }

  onSubmit() {
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.http.post<{ idCliente: number }>(this.backendUrl, this.clienteForm.value).subscribe({
      next: (respuesta) => {
        this.guardarEnTabla(respuesta.idCliente);
      },
      error: () => {
        this.guardarEnTabla('local-' + Date.now());
      }
    });
  }

  private guardarEnTabla(id: number | string) {
    const nuevoCliente: Cliente = {
      id,
      ...this.clienteForm.value
    };
    this.clientes = [nuevoCliente, ...this.clientes];
    this.isSubmitting = false;
    this.clienteForm.reset();
    this.mostrarPestana('registros');
    this.successMessage = true;
    setTimeout(() => {
      this.successMessage = false;
    }, 3000);
  }

  onReset() {
    this.clienteForm.reset();
    this.successMessage = false;
  }

  onLogout() {
    this.router.navigate(['/login']);
  }
}
