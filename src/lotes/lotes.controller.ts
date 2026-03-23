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

import { LotesService } from "./lotes.service";
import { CreateLoteDto } from "./dto/create-lote.dto";
import { UpdateLoteDto } from "./dto/update-lote.dto";
import { FilterLoteDto } from "./dto/filter-lote.dto";

import { JwtAuthGuard } from "../auth/jwt.auth.guard/jwt.auth.guard";
import { Roles } from "../auth/roles.guard/roles.decorator";
import { RolesGuard } from "src/auth/roles.guard/roles.guard";

@Controller("lotes")
export class LotesController {

  constructor(private readonly lotesService: LotesService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Admin")
  @Post()
  create(@Body() dto: CreateLoteDto) {
    return this.lotesService.create(dto);
  }

  @Get()
  findAll(@Query() filter: FilterLoteDto) {
    return this.lotesService.findAll(filter);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.lotesService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Admin")
  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateLoteDto) {
    return this.lotesService.update(+id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Admin")
  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.lotesService.remove(+id);
  }
}