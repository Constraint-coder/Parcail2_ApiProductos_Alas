import { IsArray, ValidateNested, IsDateString } from "class-validator";
import { Type } from "class-transformer";
import { CreateDetalleVentaDto } from "../../detalleventas/dto/create-detalle-venta.dto";

export class CreateVentaDto {

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetalleVentaDto)
  detalles: CreateDetalleVentaDto[];
  

  @IsDateString()
  fecha: string;

}