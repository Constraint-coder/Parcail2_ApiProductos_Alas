import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateDetalleVentaDto } from "./dto/create-detalle-venta.dto";
import { UpdateDetalleVentaDto } from "./dto/update-detalle-venta.dto";
import { FilterDetalleVentaDto } from "./dto/filter-detalle-venta.dto";

@Injectable()
export class DetalleVentaService {

  constructor(private prisma: PrismaService) {}

  async create(data: CreateDetalleVentaDto) {

    const producto = await this.prisma.producto.findUnique({
      where: { id: data.productoId }
    });

    if (!producto) {
      throw new NotFoundException("Producto no encontrado");
    }

    const lote = await this.prisma.lote.findUnique({
      where: { id: data.loteId }
    });

    if (!lote) {
      throw new NotFoundException("Lote no encontrado");
    }

    const venta = await this.prisma.venta.findUnique({
      where: { id: data.ventaId }
    });

    if (!venta) {
      throw new NotFoundException("Venta no encontrada");
    }

    if (lote.cantidadDisponible < data.cantidad) {
      throw new BadRequestException("Stock insuficiente");
    }

    const precioUnitario = lote.precioVenta;
    const total = precioUnitario * data.cantidad;

    return this.prisma.$transaction(async (tx) => {

      await tx.lote.update({
        where: { id: lote.id },
        data: {
          cantidadDisponible: {
            decrement: data.cantidad
          }
        }
      });

      return tx.detalleVenta.create({
        data: {
          productoId: data.productoId,
          loteId: data.loteId,
          ventaId: data.ventaId,
          cantidad: data.cantidad,
          precioUnitario,
          total
        },
        include: {
          producto: true,
          lote: true,
          venta: true
        }
      });

    });
  }

  async findAll(filter: FilterDetalleVentaDto) {

    const page = Number(filter.page) || 1;
    const limit = Number(filter.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filter.id) where.id = filter.id;
    if (filter.productoId) where.productoId = filter.productoId;
    if (filter.ventaId) where.ventaId = filter.ventaId;

    const [detalles, total] = await Promise.all([
      this.prisma.detalleVenta.findMany({
        where,
        skip,
        take: limit,
        include: {
          producto: true,
          lote: true,
          venta: true
        }
      }),
      this.prisma.detalleVenta.count({ where })
    ]);

    return {
      data: detalles,
      total,
      page,
      lastPage: Math.ceil(total / limit)
    };
  }

  async findOne(id: number) {

    const detalle = await this.prisma.detalleVenta.findUnique({
      where: { id },
      include: {
        producto: true,
        lote: true,
        venta: true
      }
    });

    if (!detalle) {
      throw new NotFoundException("Detalle de venta no encontrado");
    }

    return detalle;
  }

  async update(id: number, data: UpdateDetalleVentaDto) {

    const detalle = await this.prisma.detalleVenta.findUnique({
      where: { id }
    });

    if (!detalle) {
      throw new NotFoundException("Detalle de venta no encontrado");
    }

    const lote = await this.prisma.lote.findUnique({
      where: { id: detalle.loteId }
    });

    if (!lote) {
      throw new NotFoundException("Lote no encontrado");
    }

    const nuevaCantidad = data.cantidad ?? detalle.cantidad;

    const diferencia = nuevaCantidad - detalle.cantidad;

    if (diferencia > 0 && lote.cantidadDisponible < diferencia) {
      throw new BadRequestException("Stock insuficiente");
    }

    return this.prisma.$transaction(async (tx) => {

      if (diferencia !== 0) {
        await tx.lote.update({
          where: { id: lote.id },
          data: {
            cantidadDisponible: {
              decrement: diferencia
            }
          }
        });
      }

      const total = nuevaCantidad * detalle.precioUnitario;

      return tx.detalleVenta.update({
        where: { id },
        data: {
          cantidad: nuevaCantidad,
          total
        },
        include: {
          producto: true,
          lote: true,
          venta: true
        }
      });

    });
  }

  async remove(id: number) {

    const detalle = await this.prisma.detalleVenta.findUnique({
      where: { id }
    });

    if (!detalle) {
      throw new NotFoundException("Detalle de venta no encontrado");
    }

    return this.prisma.$transaction(async (tx) => {

      await tx.lote.update({
        where: { id: detalle.loteId },
        data: {
          cantidadDisponible: {
            increment: detalle.cantidad
          }
        }
      });

      return tx.detalleVenta.delete({
        where: { id }
      });

    });
  }

}