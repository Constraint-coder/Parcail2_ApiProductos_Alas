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

import { ProductosService } from "./productos.service";
import { CreateProductoDto } from "./dto/create-producto.dto";
import { UpdateProductoDto } from "./dto/update-producto.dto";
import { FilterProductoDto } from "./dto/filter-producto.dto";

import { JwtAuthGuard } from "../auth/jwt.auth.guard/jwt.auth.guard";
import { Roles } from "../auth/roles.guard/roles.decorator";
import { RolesGuard } from "src/auth/roles.guard/roles.guard";

@Controller("productos")
export class ProductosController {

  constructor(private readonly productosService: ProductosService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Admin")
  @Post()
  create(@Body() dto: CreateProductoDto) {
    return this.productosService.create(dto);
  }

  @Get()
  findAll(@Query() filter: FilterProductoDto) {
    return this.productosService.findAll(filter);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.productosService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Admin")
  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateProductoDto) {
    return this.productosService.update(+id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Admin")
  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.productosService.remove(+id);
  }
}