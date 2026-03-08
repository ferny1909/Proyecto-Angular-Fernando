import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para el ngFor

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-tareas.html', // Corregido: sin ".component"
  styleUrl: './lista-tareas.css'      // Corregido: sin ".component"
})
export class ListaTareasComponent {
  // @HostBinding para cumplir con los lineamientos del proyecto
  @HostBinding('class') clasesContenedor = 'container d-block mt-4';

  // Variables para interpolación {{ }}
  tituloApp: string = 'Gestor de Tareas Fernando';
  descripcionApp: string = 'Proyecto final del módulo de Angular';

  // Array de objetos para el listado
  listaDeTareas: any[] = [
    { descripcion: 'Configurar Bootstrap', responsable: 'Fernando' },
    { descripcion: 'Arreglar errores de rutas', responsable: 'Fernando' }
  ];

  // Función para agregar tareas de forma reactiva
  agregarNuevaTarea(inputTarea: HTMLInputElement, inputResponsable: HTMLInputElement) {
    if (inputTarea.value.trim() !== '' && inputResponsable.value.trim() !== '') {
      this.listaDeTareas.push({
        descripcion: inputTarea.value,
        responsable: inputResponsable.value
      });

      // Limpiamos los inputs usando la referencia #
      inputTarea.value = '';
      inputResponsable.value = '';
    }
  }
}