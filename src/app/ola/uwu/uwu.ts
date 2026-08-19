// ola/uwu/uwu.ts
import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-uwu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './uwu.html',
  styleUrls: ['./uwu.css']
})
export class UwuComponent implements AfterViewInit {  // <-- Asegúrate que tiene EXPORT
  @ViewChild('inputTarea') inputTarea!: ElementRef<HTMLInputElement>;
  @ViewChild('listaTareas') listaTareas!: ElementRef<HTMLUListElement>;
  @ViewChild('totalTareas') totalTareas!: ElementRef<HTMLSpanElement>;
  @ViewChild('pendientesTareas') pendientesTareas!: ElementRef<HTMLSpanElement>;

  tareas: { id: number; texto: string; completada: boolean }[] = [];
  contadorId: number = 0;

  ngAfterViewInit() {
    this.inputTarea.nativeElement.focus();
    this.actualizarEstadisticas();
  }

  agregarTarea() {
    const input = this.inputTarea.nativeElement;
    const texto = input.value.trim();
    
    if (texto) {
      this.tareas.push({
        id: this.contadorId++,
        texto: texto,
        completada: false
      });
      
      input.value = '';
      input.focus();
      this.renderizarTareas();
      this.actualizarEstadisticas();
    }
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter(t => t.id !== id);
    this.renderizarTareas();
    this.actualizarEstadisticas();
  }

  toggleCompletada(id: number) {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
      this.renderizarTareas();
      this.actualizarEstadisticas();
    }
  }

  renderizarTareas() {
    const lista = this.listaTareas.nativeElement;
    lista.innerHTML = '';

    if (this.tareas.length === 0) {
      const emptyMessage = document.createElement('div');
      emptyMessage.className = 'empty-message';
      emptyMessage.textContent = '🎉 ¡No hay tareas! Agrega una nueva.';
      lista.appendChild(emptyMessage);
      return;
    }

    this.tareas.forEach(tarea => {
      const li = document.createElement('li');
      li.className = 'tarea-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'checkbox-tarea';
      checkbox.checked = tarea.completada;
      checkbox.addEventListener('change', () => {
        this.toggleCompletada(tarea.id);
      });

      const span = document.createElement('span');
      span.textContent = tarea.texto;
      if (tarea.completada) {
        span.className = 'completada';
      }

      const btnEliminar = document.createElement('button');
      btnEliminar.className = 'btn-eliminar';
      btnEliminar.textContent = '🗑️';
      btnEliminar.addEventListener('click', () => {
        this.eliminarTarea(tarea.id);
      });

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(btnEliminar);
      lista.appendChild(li);
    });
  }

  actualizarEstadisticas() {
    const total = this.tareas.length;
    const pendientes = this.tareas.filter(t => !t.completada).length;
    
    this.totalTareas.nativeElement.textContent = `📊 Total: ${total}`;
    this.pendientesTareas.nativeElement.textContent = `⏳ Pendientes: ${pendientes}`;
  }

  manejarEnter(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.agregarTarea();
    }
  }
}