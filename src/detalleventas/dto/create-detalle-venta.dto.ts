import { IsInt, IsNumber, Min } from "class-validator";

export class CreateDetalleVentaDto {

  @IsInt()
  productoId: number;

  @IsInt()
  loteId: number;

  @IsInt()
  ventaId: number;

  @IsInt()
  @Min(1)
  cantidad: number;
  
  @IsNumber()
  precioUnitario: number;
  

}