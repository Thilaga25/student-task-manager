import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskService } from './task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  taskForm: FormGroup;
  tasks: Task[] = [];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService
  ) {
    this.taskForm = this.fb.group({
      taskName: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      dueDate: ['', Validators.required],
      priority: ['Medium']
    });

    this.tasks = this.taskService.getTasks();
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter((task) => task.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter((task) => !task.completed).length;
  }

  get taskNameControl() {
    return this.taskForm.get('taskName');
  }

  get dueDateControl() {
    return this.taskForm.get('dueDate');
  }

  toggleTask(task: Task): void {
    this.taskService.toggleTask(task.id);
    this.tasks = this.taskService.getTasks();
  }

  addTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const formValue = this.taskForm.value;

    const newTask: Task = {
      id: Date.now(),
      title: formValue.taskName,
      description: formValue.description || 'No description provided',
      dueDate: formValue.dueDate,
      priority: formValue.priority,
      completed: false
    };

    this.taskService.addTask(newTask);
    this.tasks = this.taskService.getTasks();
    this.taskForm.reset({
      taskName: '',
      description: '',
      dueDate: '',
      priority: 'Medium'
    });
  }
}
