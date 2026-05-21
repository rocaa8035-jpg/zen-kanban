import { Injectable, signal, computed, effect } from '@angular/core';
import { Board, Task } from './kanban.model';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

@Injectable({
  providedIn: 'root'
})
export class KanbanService {
  // 1. Estado privado para evitar modificaciones directas desde fuera
  private boardSignal = signal<Board>(this.loadInitialBoard());

  // Exponemos el estado como una ReadOnly Signal (Seguridad de arquitectura)
  readonly board = this.boardSignal.asReadonly();

  // 2. Contadores computados centralizados
  readonly todoCount = computed(() => this.boardSignal().todo.length);
  readonly progressCount = computed(() => this.boardSignal().progress.length);
  readonly doneCount = computed(() => this.boardSignal().done.length);

  constructor() {
    // Guardado automático por efecto reactivo
    effect(() => {
      localStorage.setItem('zen_board', JSON.stringify(this.boardSignal()));
    });
  }

  private loadInitialBoard(): Board {
    return JSON.parse(localStorage.getItem('zen_board') || 'null') || {
      todo: [
        { id: '1', title: 'Meditar 10 minutos', category: 'Mindfulness' },
        { id: '2', title: 'Diseñar wireframes del portafolio', category: 'Design' }
      ],
      progress: [{ id: '3', title: 'Refactorizar Signals en Angular', category: 'Code' }],
      done: []
    };
  }

  // 3. Métodos de mutación del estado (Inmutables)
  addTask(title: string, category: string) {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      category
    };

    this.boardSignal.update(oldBoard => ({
      ...oldBoard,
      todo: [...oldBoard.todo, newTask]
    }));
  }

  deleteTask(id: string, fromColumn: 'todo' | 'progress' | 'done') {
    this.boardSignal.update(oldBoard => ({
      ...oldBoard,
      [fromColumn]: oldBoard[fromColumn].filter(task => task.id !== id)
    }));
  }

  handleDragAndDrop(event: CdkDragDrop<Task[]>) {
    const currentBoard = { ...this.boardSignal() };

    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }

    this.boardSignal.set(currentBoard);
  }
}