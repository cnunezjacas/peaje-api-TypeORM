import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({
    example: 'john_doe_updated',
    description: 'The new username',
  })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({
    example: 'new_password123',
    description: 'The new password',
  })
  @IsOptional()
  @IsString()
  password?: string;

  @ApiPropertyOptional({ example: 'John Doe Jr.', description: 'The new name' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: 'Additional user metadata/roles' })
  @IsOptional()
  data?: any;

  @ApiPropertyOptional({ description: 'Whether the user is active/visible' })
  @IsOptional()
  @IsBoolean()
  visible?: boolean;
}
