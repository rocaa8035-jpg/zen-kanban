import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { TaskCardComponent } from './task-card/task-card.component';
import { KanbanService } from './kanban.service';
import { Task } from './kanban.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DragDropModule, FormsModule, TaskCardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
} )
export class AppComponent {
  // Inyección moderna de dependencias
  protected kanbanService = inject(KanbanService);

  // Propiedades locales solo para el formulario
  newStaticTitle = '';
  newStaticCategory = 'Work';

  handleDrop(event: CdkDragDrop<Task[]>) {
    this.kanbanService.handleDragAndDrop(event);
  }

  submitTask() {
    if (!this.newStaticTitle.trim()) return;
    
    this.kanbanService.addTask(this.newStaticTitle, this.newStaticCategory);
    this.newStaticTitle = ''; // Reset del input
  }
}