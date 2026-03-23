import { IsInt, IsNotEmpty, IsNumber, IsString, min, Min, MinLength } from "class-validator";

export class CreateLoteDto {

  @IsString()
  @IsNotEmpty({ message: "Debe ingresar un numero de lote" })
  numeroLote: string;

  @IsInt()
  @IsNotEmpty({ message: "Debe ingresar una cantidad" })
  cantidadInicial: number;

  @IsInt()
  cantidadDisponible: number;

  @IsNumber()
  @IsNotEmpty({ message: "Debe ingresar el precio" })
  precioVenta: number;

  @IsInt()
  @IsNotEmpty({ message: "Debe ingresar un codigo de producto" })
  productoId: number;
}