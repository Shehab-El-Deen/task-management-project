import { Component, EventEmitter, Output, Input } from '@angular/core';
import { TaskEditService } from '../../task-edit.service';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
  standalone: false,
})
export class TaskItem {
  @Output() editTask = new EventEmitter<any>();
  @Output() deleteTask = new EventEmitter<number>();
  @Output() toggleComplete = new EventEmitter<number>();

  @Input() id = 0;
  @Input() completed = false;
  @Input() title = '';
  @Input() description = '';
  @Input() priority = '';
  @Input() category = '';

  constructor(private taskEditService: TaskEditService) {}

  toggleCompleted(): void {
    this.completed = !this.completed;
    this.toggleComplete.emit(this.id);
  }

  onEdit(): void {
    this.editTask.emit({
      id: this.id,
      title: this.title,
      description: this.description,
      priority: this.priority,
      category: this.category,
    });
  }

  onDelete(): void {
    this.taskEditService.deleteTask(this.id);
    this.deleteTask.emit(this.id);
  }
}
