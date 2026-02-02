import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { TodoService } from './todo.service';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // 1️⃣ Get All
  @Get()
  getAll() {
    return this.todoService.findAll();
  }

  // 2️⃣ Get By ID
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.todoService.findOne(Number(id));
  }

  // 3️⃣ Create
  @Post()
  create(@Body() body: { title: string }) {
    return this.todoService.create(body);
  }

  // 4️⃣ Update
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: { title: string },
  ) {
    return this.todoService.update(Number(id), body.title);
  }

  // 5️⃣ Delete
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.todoService.remove(Number(id));
  }
}
