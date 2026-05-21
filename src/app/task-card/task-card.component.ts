// src/app/task-card/task-card.component.ts
import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { Task } from '../kanban.model';
import { taskAnimation } from '../kanban.animations'; // <-- Asegúrate que la ruta relativa sea correcta

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  animations: [taskAnimation], // <-- DECLARA LA ANIMACIÓN AQUÍ
  template: `
    <!-- Agrega @taskAnimation aquí para enlazar la directiva -->
    <div class="task-card" cdkDrag @taskAnimation>
      <div class="card-header">
        <span class="tag" [attr.data-category]="task().category">{{ task().category }}</span>
        <button class="delete-btn" (click)="onDelete.emit()" title="Eliminar tarea">×</button>
      </div>
      <p>{{ task().title }}</p>
    </div>
  `,
  styleUrls: ['./task-card.component.css']
})
export class TaskCardComponent {
  task = input.required<Task>();
  onDelete = output<void>();
}