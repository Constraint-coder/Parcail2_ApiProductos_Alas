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

import { JwtAuthGuard } from "../auth/jwt.auth.guard/jwt.auth.guard";
import { CodigosBarraService } from "./codigosbarra.service";
import { CreateCodigoBarraDto } from "./dto/create-codigos-barra.dto";
import { FilterCodigoBarraDto } from "./dto/filter-codigos-barra.dto";
import { UpdateCodigoBarraDto } from "./dto/update-codigos-barra.dto";
import { CodigoBarra } from "./entities/codigosbarra.entity";

@UseGuards(JwtAuthGuard)
@Controller("codigos-barra")
export class CodigosBarraController {

  constructor(private readonly codigosBarraService: CodigosBarraService) {}

  @Post()
  create(@Body() dto: CreateCodigoBarraDto) {
    return this.codigosBarraService.create(dto);
  }

  @Get()
  findAll(@Query() filter: FilterCodigoBarraDto) {
    return this.codigosBarraService.findAll(filter);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.codigosBarraService.findOne(+id);
  }

  @Get("scan/:codigoBarra")
  scan(@Param("codigoBarra") codigoBarra: string){
    return this.codigosBarraService.findByCodigoBarra(codigoBarra);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateCodigoBarraDto) {
    return this.codigosBarraService.update(+id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.codigosBarraService.remove(+id);
  }
}