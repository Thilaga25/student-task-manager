import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Review Algebra homework',
      description: 'Finish the practice questions before class.',
      dueDate: '2026-08-16',
      priority: 'High',
      completed: true
    },
    {
      id: 2,
      title: 'Submit Lab report',
      description: 'Upload the science report before the deadline.',
      dueDate: '2026-08-18',
      priority: 'Medium',
      completed: false
    },
    {
      id: 3,
      title: 'Prepare history notes',
      description: 'Summarize the chapter and key dates.',
      dueDate: '2026-08-19',
      priority: 'Low',
      completed: false
    }
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(task: Task): void {
    this.tasks.unshift(task);
  }

  toggleTask(taskId: number): void {
    const task = this.tasks.find((item) => item.id === taskId);

    if (task) {
      task.completed = !task.completed;
    }
  }
}
