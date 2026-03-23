import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateCodigoBarraDto } from "./dto/create-codigos-barra.dto";
import { FilterCodigoBarraDto } from "./dto/filter-codigos-barra.dto";
import { UpdateCodigoBarraDto } from "./dto/update-codigos-barra.dto";

@Injectable()
export class CodigosBarraService {

  constructor(private prisma: PrismaService) {}

async create(data: CreateCodigoBarraDto) {

  const producto = await this.prisma.producto.findUnique({
    where: { id: data.productoId }
  });

  if (!producto) {
    throw new NotFoundException("Producto no encontrado");
  }

  const codigoExistente = await this.prisma.codigoBarra.findUnique({
    where: { codigoBarra: data.codigoBarra }
  });

  if (codigoExistente) {
    throw new BadRequestException("El código de barras ya está registrado");
  }

  return this.prisma.codigoBarra.create({
    data,
    include: {
      producto: true
    }
  });

}

  async findAll(filter: FilterCodigoBarraDto) {

    const page = filter.page || 1;
    const limit = filter.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filter.id) where.id = filter.id;
    if (filter.codigoBarra) where.codigoBarra = filter.codigoBarra;
    if (filter.productoId) where.productoId = filter.productoId;

    const [codigos, total] = await Promise.all([
      this.prisma.codigoBarra.findMany({
        where,
        skip,
        take: limit,
        include: {
          producto: true
        }
      }),
      this.prisma.codigoBarra.count({ where })
    ]);

    return {
      data: codigos,
      total,
      page,
      lastPage: Math.ceil(total / limit)
    };

  }

  async findOne(id: number) {

    const codigo = await this.prisma.codigoBarra.findUnique({
      where: { id },
      include: {
        producto: true
      }
    });

    if (!codigo) {
      throw new NotFoundException("Código de barra no encontrado");
    }

    return codigo;

  }

async findByCodigoBarra(codigoBarra: string) {

  const codigo = await this.prisma.codigoBarra.findUnique({
    where: { codigoBarra },
    include: {
      producto: true
    }
  });

  if (!codigo) {
    throw new NotFoundException("Código de barra no encontrado");
  }

  const lote = await this.prisma.lote.findFirst({
    where: {
      productoId: codigo.productoId,
      cantidadDisponible: {
        gt: 0
      }
    },
    orderBy: {
      id: "asc" // FIFO
    }
  });

  if (!lote) {
    throw new NotFoundException("Producto sin stock disponible");
  }

  return {
    productoId: codigo.producto.id,
    producto: codigo.producto.nombre,
    loteId: lote.id,
    precio: lote.precioVenta,
    stockDisponible: lote.cantidadDisponible
  };

}

  async update(id: number, data: UpdateCodigoBarraDto) {

    const codigo = await this.prisma.codigoBarra.findUnique({
      where: { id }
    });

    if (!codigo) {
      throw new NotFoundException("Código de barra no encontrado");
    }

    return this.prisma.codigoBarra.update({
      where: { id },
      data,
      include: {
        producto: true
      }
    });

  }

  async remove(id: number) {

    const codigo = await this.prisma.codigoBarra.findUnique({
      where: { id }
    });

    if (!codigo) {
      throw new NotFoundException("Código de barra no encontrado");
    }

    return this.prisma.codigoBarra.delete({
      where: { id }
    });

  }

}