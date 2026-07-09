import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTodoDto {
  @ApiProperty({
    example: 'Learn NestJS',
    description: 'Title of the todo',
    required: false,
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: false,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  completed: boolean;
}
