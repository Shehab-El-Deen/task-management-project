import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskModule } from "./task/task-module";
import { TaskEditService, TaskPayload } from './task/task-edit.service';
import { Subscription } from 'rxjs';
import { FilterCriteria } from './task/components/filter-bar/filter-bar';
import { TaskStats } from './task/components/task-list/task-list';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TaskModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  showTaskForm = signal(false);
  showEditForm = signal(false);

  tasks: TaskPayload[] = [];
  filteredTasks: TaskPayload[] = [];
  stats: TaskStats = { total: 0, completed: 0, pending: 0, highPriority: 0 };
  currentFilter: FilterCriteria = { search: '', priority: 'All Priorities', category: 'All Categories' };
  private subs: Subscription[] = [];
  
  private readonly STORAGE_KEY = 'app_tasks';
  private readonly NEXT_ID_KEY = 'app_next_task_id';

  constructor(private taskEditService: TaskEditService) {}

  ngOnInit(): void {
    // Load tasks from local storage
    this.loadTasksFromStorage();
    
    // listen for created aw updated tasks
    this.subs.push(
      this.taskEditService.savedTask.subscribe((t) => {
        if (!t) return;
        const existing = this.tasks.findIndex(x => x.id === t.id);
        if (existing >= 0) {
          this.tasks[existing] = { ...t };
        } else {
          this.tasks.push({ ...t });
        }
        this.calculateStats();
        this.applyFilter();
        this.saveTasksToStorage();
      })
    );

    // listen for deleted tasks
    this.subs.push(
      this.taskEditService.deletedTask.subscribe((taskId) => {
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        this.calculateStats();
        this.applyFilter();
        this.saveTasksToStorage();
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  onTaskEdit(task: TaskPayload): void {
    this.taskEditService.openEditor(task);
    this.showEditForm.set(true);
  }

  onFilterChange(criteria: FilterCriteria): void {
    this.currentFilter = criteria;
    this.applyFilter();
  }

  private applyFilter(): void {
    this.filteredTasks = this.tasks.filter((task) => {
      if (this.currentFilter.search) {
        const search = this.currentFilter.search;
        const matchesSearch =
          task.title.toLowerCase().includes(search) ||
          task.description.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }

      // Filter by priority
      if (this.currentFilter.priority !== 'All Priorities') {
        if (task.priority !== this.currentFilter.priority) return false;
      }

      // Filter by category
      if (this.currentFilter.category !== 'All Categories') {
        if (task.category !== this.currentFilter.category) return false;
      }

      return true;
    });
  }

  private saveTasksToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks));
  }

  private loadTasksFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        this.tasks = JSON.parse(stored);
        const maxId = this.tasks.reduce((max, task) => Math.max(max, task.id), 0);
        localStorage.setItem(this.NEXT_ID_KEY, String(maxId));
        this.calculateStats();
        this.applyFilter();
      } catch (e) {
        console.error('Failed to load tasks from storage:', e);
        this.tasks = [];
      }
    }
  }

  onToggleComplete(taskId: number): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      this.calculateStats();
      this.saveTasksToStorage();
      this.applyFilter();
    }
  }

  private calculateStats(): void {
    this.stats = {
      total: this.tasks.length,
      completed: this.tasks.filter(t => t.completed).length,
      pending: this.tasks.filter(t => !t.completed).length,
      highPriority: this.tasks.filter(t => t.priority === 'High').length,
    };
  }
}
