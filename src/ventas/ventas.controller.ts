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

import { VentasService } from "./ventas.service";
import { CreateVentaDto } from "./dto/create-venta.dto";
import { UpdateVentaDto } from "./dto/update-venta.dto";
import { FilterVentaDto } from "./dto/filter-venta.dto";

import { JwtAuthGuard } from "../auth/jwt.auth.guard/jwt.auth.guard";
import { RolesGuard } from "src/auth/roles.guard/roles.guard";

@Controller("ventas")
export class VentasController {

  constructor(private readonly ventasService: VentasService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateVentaDto) {
    return this.ventasService.create(dto);
  }

  @Get()
  findAll(@Query() filter: FilterVentaDto) {
    return this.ventasService.findAll(filter);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.ventasService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateVentaDto) {
    return this.ventasService.update(+id, dto);
  }

  @UseGuards(JwtAuthGuard)

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.ventasService.remove(+id);
  }
}