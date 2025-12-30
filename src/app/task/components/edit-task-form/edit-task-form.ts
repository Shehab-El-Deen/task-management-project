import { Component, EventEmitter, Output, Input, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { TaskEditService, TaskPayload } from '../../task-edit.service';

@Component({
  selector: 'app-edit-task-form',
  templateUrl: './edit-task-form.html',
  styleUrl: './edit-task-form.css',
  standalone: false,
})
export class EditTaskForm implements OnInit, OnDestroy {
  @Output() close = new EventEmitter<void>();
  @Input() visible = false;
  // form fields (will be populated from the service)
  title: string = '';
  description: string = '';
  priority: string = '';
  category: string = '';

  private editingId: number | null = null;
  private subs: Subscription[] = [];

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

  ngOnInit(): void {
    this.subs.push(
      this.taskEditService.editingTask.subscribe((task) => {
        if (task) {
          this.editingId = task.id;
          this.title = task.title;
          this.description = task.description;
          this.selectedPriority = task.priority || this.priorities[0];
          this.selectedCategory = task.category || this.categories[0];
          this.visible = true;
        } else {
          // clear
          this.editingId = null;
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

// eb3at lel service el updated task
  save(): void {
    if (this.editingId == null) return;
    const updated: TaskPayload = {
      id: this.editingId,
      title: this.title,
      description: this.description,
      priority: this.selectedPriority,
      category: this.selectedCategory,
    };
    this.taskEditService.saveEditedTask(updated);
    this.close.emit();
  }
}
