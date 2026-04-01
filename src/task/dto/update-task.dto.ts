import { IsBoolean, IsNotEmpty, IsString, Length } from 'class-validator';

export class UpdateTaskDto {
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title not must be empty' })
  @Length(2, 40)
  title: string;

  @IsBoolean({ message: 'Стутус должен быть булевым выражением!' })
  isComplited: boolean;
}
