import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

export interface ClienteRegistro {
  id: number;
  nombre: string;
  apellido: string;
  cedula: string;
  email: string;
  telefono: string;
  sexo: string;
  direccion: string;
  fechaNacimiento: string;
  confirmado?: boolean;
}

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cliente-form.component.html',
  styleUrls: ['./cliente-form.component.css']
})
export class ClienteFormComponent implements OnInit {
  clienteForm: FormGroup;
  private http = inject(HttpClient);

  activeTab: 'registros' | 'nuevo' = 'registros';
  isSubmitting = false;
  bannerMessage = '';
  editingId: number | null = null;

  // Filtros y ordenamiento (Retos extra)
  searchTerm = '';
  sexoFilter = '';
  sortColumn: keyof ClienteRegistro = 'id';
  sortAsc = true;

  // 5 registros iniciales cargados desde arreglo de objetos
  clientes: ClienteRegistro[] = [
    {
      id: 1,
      nombre: 'Ana',
      apellido: 'Pérez',
      cedula: '1053801101',
      email: 'ana.perez@mail.com',
      telefono: '3104567891',
      sexo: 'F',
      direccion: 'Cra 23 # 45-12',
      fechaNacimiento: '1999-04-15'
    },
    {
      id: 2,
      nombre: 'Carlos',
      apellido: 'Gómez',
      cedula: '1053801102',
      email: 'carlos.gomez@mail.com',
      telefono: '3115678902',
      sexo: 'M',
      direccion: 'Calle 65 # 18-30',
      fechaNacimiento: '1997-08-22'
    },
    {
      id: 3,
      nombre: 'Laura',
      apellido: 'Martínez',
      cedula: '1053801103',
      email: 'laura.mtz@mail.com',
      telefono: '3126789013',
      sexo: 'F',
      direccion: 'Av. Santander # 50-10',
      fechaNacimiento: '2000-01-11'
    },
    {
      id: 4,
      nombre: 'Mateo',
      apellido: 'Rodríguez',
      cedula: '1053801104',
      email: 'mateo.rod@mail.com',
      telefono: '3157890124',
      sexo: 'M',
      direccion: 'Cra 19 # 32-08',
      fechaNacimiento: '1998-11-05'
    },
    {
      id: 5,
      nombre: 'Sofía',
      apellido: 'Herrera',
      cedula: '1053801105',
      email: 'sofia.herrera@mail.com',
      telefono: '3208901235',
      sexo: 'O',
      direccion: 'Calle 52 # 24-19',
      fechaNacimiento: '2001-06-30'
    }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.clienteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      cedula: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.minLength(7)]],
      sexo: ['', Validators.required],
      direccion: ['', Validators.required],
      fechaNacimiento: ['', Validators.required],
      confirmado: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    // Intenta sincronizar con backend local si está disponible, conservando los datos iniciales si no lo está
    this.http.get<any[]>('http://localhost:3000/api/clientes').subscribe({
      next: (rows) => {
        if (Array.isArray(rows) && rows.length > 0) {
          this.clientes = rows.map((r) => ({
            id: r.id,
            nombre: r.nombre,
            apellido: r.apellido,
            cedula: r.cedula,
            email: r.email || '',
            telefono: r.telefono || '',
            sexo: r.sexo || 'O',
            direccion: r.direccion || '',
            fechaNacimiento: r.fecha_nacimiento ? String(r.fecha_nacimiento).slice(0, 10) : ''
          }));
        }
      },
      error: () => {
        // Sin backend activo: opera con el arreglo local inicial sin interrumpir la demo
      }
    });
  }

  mostrarPestana(tab: 'registros' | 'nuevo'): void {
    this.activeTab = tab;
    if (tab === 'nuevo' && this.editingId === null) {
      this.clienteForm.reset({ sexo: '', confirmado: false });
    }
  }

  get clientesFiltrados(): ClienteRegistro[] {
    const query = this.searchTerm.trim().toLowerCase();

    const filtrados = this.clientes.filter((c) => {
      const nombreCompleto = `${c.nombre} ${c.apellido}`.toLowerCase();
      const coincideTexto =
        !query ||
        nombreCompleto.includes(query) ||
        c.cedula.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query);
      const coincideSexo = !this.sexoFilter || c.sexo === this.sexoFilter;
      return coincideTexto && coincideSexo;
    });

    return filtrados.sort((a, b) => {
      const valA = a[this.sortColumn] ?? '';
      const valB = b[this.sortColumn] ?? '';
      if (typeof valA === 'number' && typeof valB === 'number') {
        return this.sortAsc ? valA - valB : valB - valA;
      }
      return this.sortAsc
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
  }

  ordenarPor(col: keyof ClienteRegistro): void {
    if (this.sortColumn === col) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortColumn = col;
      this.sortAsc = true;
    }
  }

  hasError(controlName: string): boolean {
    const ctrl = this.clienteForm.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const raw = this.clienteForm.value;

    const payload: ClienteRegistro = {
      id: this.editingId !== null ? this.editingId : this.siguienteId(),
      nombre: raw.nombre.trim(),
      apellido: raw.apellido.trim(),
      cedula: raw.cedula.trim(),
      email: raw.email.trim(),
      telefono: raw.telefono.trim(),
      sexo: raw.sexo,
      direccion: raw.direccion.trim(),
      fechaNacimiento: raw.fechaNacimiento
    };

    const finalizarGuardado = (esEdicion: boolean) => {
      if (esEdicion) {
        this.clientes = this.clientes.map((c) => (c.id === payload.id ? payload : c));
        this.bannerMessage = `Registro de ${payload.nombre} ${payload.apellido} actualizado correctamente.`;
      } else {
        this.clientes = [...this.clientes, payload];
        this.bannerMessage = `Cliente ${payload.nombre} ${payload.apellido} agregado a la tabla.`;
      }
      this.isSubmitting = false;
      this.editingId = null;
      this.clienteForm.reset({ sexo: '', confirmado: false });
      this.activeTab = 'registros';
    };

    const esEdicion = this.editingId !== null;

    if (!esEdicion) {
      this.http.post<any>('http://localhost:3000/api/clientes', payload).subscribe({
        next: (res) => {
          if (res && res.idCliente) {
            payload.id = res.idCliente;
          }
          finalizarGuardado(false);
        },
        error: () => {
          // Si el backend no está iniciado, agrega igualmente el registro en la tabla en memoria
          finalizarGuardado(false);
        }
      });
    } else {
      finalizarGuardado(true);
    }
  }

  editarCliente(cliente: ClienteRegistro): void {
    this.editingId = cliente.id;
    this.clienteForm.setValue({
      nombre: cliente.nombre,
      apellido: cliente.apellido,
      cedula: cliente.cedula,
      email: cliente.email,
      telefono: cliente.telefono,
      sexo: cliente.sexo,
      direccion: cliente.direccion,
      fechaNacimiento: cliente.fechaNacimiento,
      confirmado: true
    });
    this.activeTab = 'nuevo';
  }

  cancelarEdicion(): void {
    this.editingId = null;
    this.clienteForm.reset({ sexo: '', confirmado: false });
    this.activeTab = 'registros';
  }

  eliminarCliente(id: number): void {
    this.clientes = this.clientes.filter((c) => c.id !== id);
    this.bannerMessage = `Registro #${id} eliminado de la tabla.`;
    this.http.delete(`http://localhost:3000/api/clientes/${id}`).subscribe({
      error: () => {}
    });
  }

  onReset(): void {
    this.editingId = null;
    this.clienteForm.reset({ sexo: '', confirmado: false });
  }

  onLogout(): void {
    this.router.navigate(['/login']);
  }

  private siguienteId(): number {
    return this.clientes.length > 0 ? Math.max(...this.clientes.map((c) => c.id)) + 1 : 1;
  }
}
