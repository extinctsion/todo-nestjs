import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  private readonly logger = new Logger(TodoService.name);
  private todos = [
    {
      id: 1,
      title: 'Todo 1',
      completed: false,
    },
    {
      id: 2,
      title: 'Todo 2',
      completed: false,
    },
    {
      id: 3,
      title: 'Todo 3',
      completed: false,
    },
  ];

  findAll() {
    this.logger.log('Fetching all todos');
    return this.todos;
  }

  findOne(id: number) {
    const todo = this.todos.find((todo) => todo.id === id);

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  create(createTodoDto: CreateTodoDto) {
    const todo = {
      id: this.todos.length + 1,
      completed: false,
      ...createTodoDto,
    };

    this.todos.push(todo);

    return todo;
  }

  update(id: number, UpdateTodoDto: UpdateTodoDto) {
    const todo = this.findOne(id);

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    todo.title = UpdateTodoDto.title;
    todo.completed = UpdateTodoDto.completed;

    return todo;
  }

  delete(id: number) {
    const todo = this.findOne(id);

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    this.todos = this.todos.filter((todo) => todo.id !== id);

    return todo;
  }
}
