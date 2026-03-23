import { IsBoolean, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class CreateProductoDto {

  @IsString()
  @IsNotEmpty({ message: "Debe ingresar un nombre" })
  nombre: string;

  @IsBoolean()
  @IsOptional()
  estado?: boolean;
}