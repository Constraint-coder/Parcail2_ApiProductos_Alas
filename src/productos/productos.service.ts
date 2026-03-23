import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateProductoDto } from "./dto/create-producto.dto";
import { UpdateProductoDto } from "./dto/update-producto.dto";
import { FilterProductoDto } from "./dto/filter-producto.dto";

@Injectable()
export class ProductosService {

  constructor(private prisma: PrismaService) {}

  async create(data: CreateProductoDto) {
    return this.prisma.producto.create({
      data
    });
  }

  async findAll(filter: FilterProductoDto) {

    const { page = 1, limit = 10, nombre } = filter;

    const skip = (page - 1) * limit;

    const where = {
      estado: true,
      nombre: nombre
        ? {
            contains: nombre,
            mode: "insensitive"
          }
        : undefined
    };

    const [productos, total] = await Promise.all([
      this.prisma.producto.findMany({
        where,
        skip,
        take: limit,
        include: {
          lotes: true,
          detalles: true
        }
      }),
      this.prisma.producto.count({ where })
    ]);

    return {
      data: productos,
      total,
      page,
      lastPage: Math.ceil(total / limit)
    };
  }

  async findOne(id: number) {

    const producto = await this.prisma.producto.findUnique({
      where: { id },
      include: {
        lotes: true,
        detalles: true
      }
    });

    if (!producto) {
      throw new NotFoundException("Producto no encontrado");
    }

    return producto;
  }

  async update(id: number, data: UpdateProductoDto) {
    return this.prisma.producto.update({
      where: { id },
      data
    });
  }

  async remove(id: number) {
    return this.prisma.producto.update({
      where: { id },
      data: { estado: false }
    });
  }
}