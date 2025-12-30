import { Component, EventEmitter, Output, Input } from '@angular/core';
import { TaskEditService } from '../../task-edit.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
  standalone: false,
})
export class TaskForm {
  @Output() close = new EventEmitter<void>();
  @Input() visible = false;

  title = '';
  description = '';

  priorities: string[] = [ 'Low', 'Medium', 'High'];
  categories: string[] = [ 'Work', 'Personal', 'Other'];

  showPriorityDropdown = false;
  showCategoryDropdown = false;

  selectedPriority = this.priorities[0];
  selectedCategory = this.categories[0];

  constructor(private taskEditService: TaskEditService) {}


  togglePriority(): void {
    this.showPriorityDropdown = !this.showPriorityDropdown;
    if (this.showPriorityDropdown) {
      this.showCategoryDropdown = false;
    }
  }

  toggleCategory(): void {
    this.showCategoryDropdown = !this.showCategoryDropdown;
    if (this.showCategoryDropdown) {
      this.showPriorityDropdown = false;
    }
  }


  selectPriority(value: string): void {
    this.selectedPriority = value;
    this.showPriorityDropdown = false;
  }

  selectCategory(value: string): void {
    this.selectedCategory = value;
    this.showCategoryDropdown = false;
  }

  save(): void {
    const created = this.taskEditService.createTask({
      title: this.title,
      description: this.description,
      priority: this.selectedPriority,
      category: this.selectedCategory,
    });
   
    this.title = '';
    this.description = ' ';
    this.selectedPriority = this.priorities[0];
    this.selectedCategory = this.categories[0];
    this.close.emit();
  }


}
