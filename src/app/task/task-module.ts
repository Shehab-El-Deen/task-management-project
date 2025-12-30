import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { FilterBar } from './components/filter-bar/filter-bar';
import { TaskItem } from './components/task-item/task-item';
import { EditTaskForm } from './components/edit-task-form/edit-task-form';
import { Header } from './components/header/header';



@NgModule({
  declarations: [
    TaskForm,
    TaskList,
    FilterBar,
    TaskItem,
    EditTaskForm,
    Header
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [TaskForm, TaskList, FilterBar, TaskItem, EditTaskForm, Header]
})
export class TaskModule { }
