import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface FilterCriteria {
  search: string;
  priority: string;
  category: string;
}

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
  standalone: false,
})
export class FilterBar {
  @Output() newTask = new EventEmitter<void>();
  @Output() filterChange = new EventEmitter<FilterCriteria>();
  
  priorities: string[] = ['All Priorities', 'Low', 'Medium', 'High'];
  categories: string[] = ['All Categories', 'Work', 'Personal', 'Other'];
  searchTask: string = '';

  showPriorityDropdown = false;
  showCategoryDropdown = false;

  selectedPriority = this.priorities[0];
  selectedCategory = this.categories[0];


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
    this.emitFilterChange();
  }

  selectCategory(value: string): void {
    this.selectedCategory = value;
    this.showCategoryDropdown = false;
    this.emitFilterChange();
  }

  filterTasks(): void {
    this.emitFilterChange();
  }

  private emitFilterChange(): void {
    const criteria: FilterCriteria = {
      search: this.searchTask.toLowerCase(),
      priority: this.selectedPriority,
      category: this.selectedCategory,
    };
    this.filterChange.emit(criteria);
  }
}
