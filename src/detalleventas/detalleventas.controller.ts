import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Query,
  UseGuards
} from "@nestjs/common";

import { DetalleVentaService}  from"./detalleventas.service";
import { CreateDetalleVentaDto } from "./dto/create-detalle-venta.dto";
import { UpdateDetalleVentaDto } from "./dto/update-detalle-venta.dto";
import { FilterDetalleVentaDto } from "./dto/filter-detalle-venta.dto";

import { JwtAuthGuard } from "../auth/jwt.auth.guard/jwt.auth.guard";

@Controller("detalleventas")
export class DetalleVentasController {

  constructor(private readonly detalleventasService: DetalleVentaService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateDetalleVentaDto) {
    return this.detalleventasService.create(dto);
  }

  @Get()
  findAll(@Query() filter: FilterDetalleVentaDto) {
    return this.detalleventasService.findAll(filter);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.detalleventasService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateDetalleVentaDto) {
    return this.detalleventasService.update(+id, dto);
  }

  @UseGuards(JwtAuthGuard)

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.detalleventasService.remove(+id);
  }
}