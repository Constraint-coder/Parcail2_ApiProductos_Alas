import { PartialType } from "@nestjs/mapped-types";
import { CreateCodigoBarraDto } from "./create-codigos-barra.dto";

export class UpdateCodigoBarraDto extends PartialType(CreateCodigoBarraDto) {}