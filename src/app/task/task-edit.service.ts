import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export interface TaskPayload {
  id: number;
  title: string;
  description: string;
  priority: string;
  category: string;
  completed?: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskEditService {
  private _editingTask = new BehaviorSubject<TaskPayload | null>(null);
  readonly editingTask = this._editingTask.asObservable();

  private _savedTask = new Subject<TaskPayload>();
  readonly savedTask = this._savedTask.asObservable();

  private _deletedTask = new Subject<number>();
  readonly deletedTask = this._deletedTask.asObservable();

  private _nextId = this.getNextIdFromStorage();

  constructor() {}

  private getNextIdFromStorage(): number {
    const stored = localStorage.getItem('app_next_task_id');
    return stored ? parseInt(stored, 10) : 0;
  }

  openEditor(task: TaskPayload) {
    this._editingTask.next({ ...task });
  }

  saveEditedTask(task: TaskPayload) {
    this._savedTask.next({ ...task });
    this._editingTask.next(null);
  }

  cancelEditing() {
    this._editingTask.next(null);
  }

  createTask(task: Omit<TaskPayload, 'id'>) {
    const newTask: TaskPayload = {
      id: ++this._nextId,
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category,
      completed: task.completed ?? false,
    };
    localStorage.setItem('app_next_task_id', String(this._nextId));
    this._savedTask.next({ ...newTask });
    return newTask;
  }

  deleteTask(taskId: number) {
    this._deletedTask.next(taskId);
  }
}
