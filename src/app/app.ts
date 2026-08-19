// app.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tareas: { id: number; texto: string; completada: boolean }[] = [];
  nuevaTarea: string = '';
  contadorId: number = 0;

  agregarTarea() {
    if (this.nuevaTarea.trim()) {
      this.tareas.push({
        id: this.contadorId++,
        texto: this.nuevaTarea,
        completada: false
      });
      this.nuevaTarea = '';
    }
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter(tarea => tarea.id !== id);
  }

  toggleCompletada(id: number) {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
    }
  }

  get tareasPendientes() {
    return this.tareas.filter(t => !t.completada).length;
  }
}