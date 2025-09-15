import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'La description est obligatoire' })
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @IsPositive({ message: 'Le prix doit être un nombre positif' })
  price: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(0, { message: 'La quantité doit être au minimum 0' })
  quantity: number;
}
