import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  private tasks = [
    {
      id: 1,
      title: 'nest',
      isComplited: false,
    },
    {
      id: 2,
      title: 'build',
      isComplited: true,
    },
  ];

  findAll() {
    return this.tasks;
  }

  findById(id: number) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  create(dto: CreateTaskDto) {
    const { title, description, priority, tags } = dto;

    const newTsk = {
      id: this.tasks.length + 1,
      title: title,
      discription: description,
      priority: priority,
      tags: tags,
      isComplited: false,
    };

    this.tasks.push(newTsk);

    return this.tasks;
  }

  update(id: number, dto: UpdateTaskDto) {
    const task = this.findById(id);
    const { title, isComplited } = dto;

    task.title = title;
    task.isComplited = isComplited;

    return task;
  }

  patchTask(id: number, dto: Partial<UpdateTaskDto>) {
    const task = this.findById(id);

    Object.assign(task, dto);

    return task;
  }

  deleteTask(id: number) {
    const task = this.findById(id);

    this.tasks = this.tasks.filter((t) => t.id !== id);

    return task;
  }
}
