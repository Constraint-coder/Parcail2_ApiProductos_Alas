import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateLoteDto } from "./dto/create-lote.dto";
import { UpdateLoteDto } from "./dto/update-lote.dto";
import { FilterLoteDto } from "./dto/filter-lote.dto";
import { Prisma } from '@prisma/client';

@Injectable()
export class LotesService {

  constructor(private prisma: PrismaService) {}


async create(data: CreateLoteDto) {

    const producto = await this.prisma.producto.findUnique({
      where: { id: data.productoId }
    });

    if (!producto) {
      throw new NotFoundException("Producto no encontrado");
    }

  return this.prisma.lote.create({
    data
  });
}

  async findAll(filter: FilterLoteDto) {

    const { page = 1, limit = 10, productoId } = filter;

    const skip = (page - 1) * limit;

    const where = {
      productoId: productoId ? Number(productoId) : undefined
    };

    const [lotes, total] = await Promise.all([
      this.prisma.lote.findMany({
        where,
        skip,
        take: limit,
        include: {
          producto: true
        }
      }),
      this.prisma.lote.count({ where })
    ]);

    return {
      data: lotes,
      total,
      page,
      lastPage: Math.ceil(total / limit)
    };
  }

  async findOne(id: number) {

    const lote = await this.prisma.lote.findUnique({
      where: { id },
      include: {
        producto: true
      }
    });

    if (!lote) {
      throw new NotFoundException("Lote no encontrado");
    }

    return lote;
  }
    async findOneLote(numeroLote: string) {

    const numerolote = await this.prisma.lote.findMany({
      where: { numeroLote },
      include: {
        producto: true
      }
    });

    if (!numerolote) {
      throw new NotFoundException("Lote no encontrado");
    }

    return numerolote;
  }

  async update(id: number, data: UpdateLoteDto) {
    return this.prisma.lote.update({
      where: { id },
      data
    });
  }

  async remove(id: number) {
    return this.prisma.lote.delete({
      where: { id }
    });
  }
}