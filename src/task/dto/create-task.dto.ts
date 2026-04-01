import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';
import { StartsWith } from '../decorators/start-with.decorator';

export enum TaskTag {
  WORK = 'work',
  STUDY = 'study',
  HOME = 'home',
}

export class CreateTaskDto {
  @IsString({ message: 'Title must be a string' })
  @StartsWith('Task: ')
  @IsNotEmpty({ message: 'Title not must be empty' })
  @Length(2, 40)
  title: string;

  @IsString({ message: 'Описание должно быть строкой!' })
  @IsOptional()
  description: string;

  @IsInt({ message: 'Приорет должен быть целым числом!' })
  @IsPositive({ message: 'Приоритет дожен быть положительным!' })
  @IsOptional()
  priority: number;

  @IsArray({ message: 'Теги это массив!' })
  @IsEnum(TaskTag, { message: 'Недопустимое значение тега!', each: true })
  @IsOptional()
  tags: TaskTag[];
}
