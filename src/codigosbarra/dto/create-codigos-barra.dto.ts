import { IsInt, IsNotEmpty, IsString, Min, MinLength } from "class-validator";

export class CreateCodigoBarraDto {

  @IsString()
  @IsNotEmpty({ message: "Debe ingresar un código de barra válido" })
  codigoBarra: string;


  @IsInt()
  @Min(1, {message:"debe ingresear un codigo de producto valido valido"})
  productoId: number;

}