import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Mascota {
  id: number;
  nombre: string;
  edad: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nombre = '';
  edad: number | null = null;
  modoEdicion = false;
  idEdicion: number | null = null;
  private nextId = 4;

  // Referencia: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  mascotas: Mascota[] = [
    { id: 1, nombre: 'Pluto',  edad: 20  },
    { id: 2, nombre: 'Mickey', edad: 120 },
    { id: 3, nombre: 'Mark',   edad: 20  }
  ];

  guardar(): void {
    if (!this.nombre || this.edad === null) return;

    if (this.modoEdicion && this.idEdicion !== null) {
      this.mascotas = this.mascotas.map(m =>
        m.id === this.idEdicion ? { ...m, nombre: this.nombre, edad: this.edad! } : m
      );
      this.cancelar();
    } else {
      this.mascotas.push({ id: this.nextId++, nombre: this.nombre, edad: this.edad });
      this.limpiar();
    }
  }

  editar(mascota: Mascota): void {
    this.nombre = mascota.nombre;
    this.edad = mascota.edad;
    this.modoEdicion = true;
    this.idEdicion = mascota.id;
  }

  eliminar(id: number): void {
    this.mascotas = this.mascotas.filter(m => m.id !== id);
  }

  cancelar(): void {
    this.modoEdicion = false;
    this.idEdicion = null;
    this.limpiar();
  }

  limpiar(): void {
    this.nombre = '';
    this.edad = null;
  }
}