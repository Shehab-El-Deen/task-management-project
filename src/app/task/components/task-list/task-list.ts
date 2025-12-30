import { Component, Input } from '@angular/core';

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
}

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
  standalone: false
})
export class TaskList {
  @Input() stats: TaskStats = {
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0
  };
}
