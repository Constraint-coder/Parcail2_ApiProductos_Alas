import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateVentaDto } from "./dto/create-venta.dto";
import { UpdateVentaDto } from "./dto/update-venta.dto";
import { FilterVentaDto } from "./dto/filter-venta.dto";

@Injectable()
export class VentasService {

  constructor(private prisma: PrismaService) {}

  async create(data: CreateVentaDto) {

    if (!data.detalles || data.detalles.length === 0) {
      throw new BadRequestException("La venta debe contener al menos un detalle");
    }

    return this.prisma.$transaction(async (tx) => {

      let totalVenta = 0;

      const detallesCalculados: any[] = [];

      for (const detalle of data.detalles) {

        const producto = await tx.producto.findUnique({
          where: { id: detalle.productoId }
        });

        if (!producto) {
          throw new NotFoundException(`Producto ${detalle.productoId} no encontrado`);
        }

        const lote = await tx.lote.findUnique({
          where: { id: detalle.loteId }
        });

        if (!lote) {
          throw new NotFoundException(`Lote ${detalle.loteId} no encontrado`);
        }

        if (lote.cantidadDisponible < detalle.cantidad) {
          throw new BadRequestException(`Stock insuficiente para el producto ${producto.nombre}`);
        }

        const total = detalle.cantidad * detalle.precioUnitario;

        totalVenta += total;

        // descontar inventario
        await tx.lote.update({
          where: { id: lote.id },
          data: {
            cantidadDisponible: {
              decrement: detalle.cantidad
            }
          }
        });

        detallesCalculados.push({
          productoId: detalle.productoId,
          loteId: detalle.loteId,
          cantidad: detalle.cantidad,
          precioUnitario: detalle.precioUnitario,
          total
        });

      }

      const venta = await tx.venta.create({
        data: {
          total: totalVenta,
          detalles: {
            create: detallesCalculados
          }
        },
        include: {
          detalles: {
            include: {
              producto: true,
              lote: true
            }
          }
        }
      });

      return venta;

    });

  }

  async findAll(filter: FilterVentaDto) {

    const page = Number(filter.page) || 1;
    const limit = Number(filter.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filter.id) where.id = filter.id;
    if (filter.fecha) where.fecha = new Date(filter.fecha);

    const [ventas, total] = await Promise.all([
      this.prisma.venta.findMany({
        where,
        skip,
        take: limit,
        orderBy: { fecha: "desc" },
        include: {
          detalles: {
            include: {
              producto: true,
              lote: true
            }
          }
        }
      }),
      this.prisma.venta.count({ where })
    ]);

    return {
      data: ventas,
      total,
      page,
      lastPage: Math.ceil(total / limit)
    };
  }

  async findOne(id: number) {

    const venta = await this.prisma.venta.findUnique({
      where: { id },
      include: {
        detalles: {
          include: {
            producto: true,
            lote: true
          }
        }
      }
    });

    if (!venta) {
      throw new NotFoundException("Venta no encontrada");
    }

    return venta;
  }

  async update(id: number, data: UpdateVentaDto) {

    const venta = await this.prisma.venta.findUnique({
      where: { id }
    });

    if (!venta) {
      throw new NotFoundException("Venta no encontrada");
    }

    return this.prisma.$transaction(async (tx) => {

      // restaurar inventario de los detalles antiguos
      const detallesViejos = await tx.detalleVenta.findMany({
        where: { ventaId: id }
      });

      for (const detalle of detallesViejos) {
        await tx.lote.update({
          where: { id: detalle.loteId },
          data: {
            cantidadDisponible: {
              increment: detalle.cantidad
            }
          }
        });
      }

      await tx.detalleVenta.deleteMany({
        where: { ventaId: id }
      });

      let totalVenta = 0;
      const nuevosDetalles: any[] = [];

      for (const detalle of data.detalles || []) {

        const lote = await tx.lote.findUnique({
          where: { id: detalle.loteId }
        });

        if (!lote) {
          throw new NotFoundException(`Lote ${detalle.loteId} no encontrado`);
        }

        if (lote.cantidadDisponible < detalle.cantidad) {
          throw new BadRequestException("Stock insuficiente");
        }

        const total = detalle.cantidad * detalle.precioUnitario;

        totalVenta += total;

        await tx.lote.update({
          where: { id: lote.id },
          data: {
            cantidadDisponible: {
              decrement: detalle.cantidad
            }
          }
        });

        nuevosDetalles.push({
          productoId: detalle.productoId,
          loteId: detalle.loteId,
          cantidad: detalle.cantidad,
          precioUnitario: detalle.precioUnitario,
          total
        });

      }

      const ventaActualizada = await tx.venta.update({
        where: { id },
        data: {
          total: totalVenta,
          detalles: {
            create: nuevosDetalles
          }
        },
        include: {
          detalles: {
            include: {
              producto: true,
              lote: true
            }
          }
        }
      });

      return ventaActualizada;

    });

  }

  async remove(id: number) {

    const venta = await this.prisma.venta.findUnique({
      where: { id }
    });

    if (!venta) {
      throw new NotFoundException("Venta no encontrada");
    }

    return this.prisma.$transaction(async (tx) => {

      const detalles = await tx.detalleVenta.findMany({
        where: { ventaId: id }
      });

      // devolver inventario
      for (const detalle of detalles) {
        await tx.lote.update({
          where: { id: detalle.loteId },
          data: {
            cantidadDisponible: {
              increment: detalle.cantidad
            }
          }
        });
      }

      await tx.detalleVenta.deleteMany({
        where: { ventaId: id }
      });

      return tx.venta.delete({
        where: { id }
      });

    });

  }

}