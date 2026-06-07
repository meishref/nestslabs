import { Injectable, NotFoundException } from '@nestjs/common';

import { Course } from './interfaces/course.interface';
import { CreateCourseDto } from './dto/create-course.dto';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];
  private nextId = 1;

  create(createCourseDto: CreateCourseDto) {
    const course: Course = {
      id: this.nextId++,
      ...createCourseDto,
    };

    this.courses.push(course);

    return course;
  }

  findAll() {
    return this.courses;
  }

  findOne(id: number) {
    const course = this.courses.find((course) => course.id === id);

    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }

    return course;
  }

  update(id: number, updateCourseDto: Partial<CreateCourseDto>) {
    const index = this.courses.findIndex((course) => course.id === id);

    if (index === -1) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }

    this.courses[index] = {
      ...this.courses[index],
      ...updateCourseDto,
    };

    return this.courses[index];
  }

  remove(id: number) {
    const index = this.courses.findIndex((course) => course.id === id);

    if (index === -1) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }

    return this.courses.splice(index, 1)[0];
  }
}
