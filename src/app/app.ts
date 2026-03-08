import { Component } from '@angular/core';
import { ListaTareasComponent } from './componentes/lista-tareas/lista-tareas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaTareasComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { // <--- Este nombre debe coincidir con el de main.ts
  titulo = 'Proyecto Fernando';
}