import { IsString, IsArray, IsNotEmpty, ArrayNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOAuthClientDto {
  @ApiProperty({ example: 'My App' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: ['http://localhost:4200/callback'], type: [String] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  redirectUris: string[];

  @ApiProperty({
    example: ['authorization_code', 'client_credentials', 'refresh_token'],
    type: [String],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  grants: string[];

  @ApiProperty({ example: ['read', 'write'], type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  scopes?: string[];
}
