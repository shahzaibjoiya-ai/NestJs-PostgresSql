import { Injectable } from '@nestjs/common';

@Injectable()
export class TodoService {
  private todos = [
    { id: 1, title: 'Learn NestJS' },
    { id: 2, title: 'Practice APIs' },
  ];

  findAll() {
    return this.todos;
  }

  findOne(id: number) {
    return this.todos.find(todo => todo.id === id);
  }

  create(todo: { title: string }) {
    const newTodo = {
      id: this.todos.length + 1,
      title: todo.title,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, title: string) {
    const todo = this.todos.find(todo => todo.id === id);
    if (todo) {
      todo.title = title;
    }
    return todo;
  }

  remove(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    return { message: 'Todo deleted successfully' };
  }
}
