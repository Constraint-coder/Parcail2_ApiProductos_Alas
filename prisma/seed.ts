import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {

  console.log("🌱 Iniciando seed...")

  const password = await bcrypt.hash("123456", 10)

  // 👤 Usuario
  const usuario = await prisma.usuario.create({
    data: {
      nombre: "Administrador",
      email: "admin@admin.com",
      password,
      rol: "Admin"
    }
  })

  console.log("Usuario creado:", usuario.email)


  // 📦 Productos
  const coca = await prisma.producto.create({
    data: {
      nombre: "Coca Cola 1L"
    }
  })

  const arroz = await prisma.producto.create({
    data: {
      nombre: "Arroz 1Kg"
    }
  })


  // 🏷️ Codigos de barra
  await prisma.codigoBarra.createMany({
    data: [
      {
        codigoBarra: "7501234567890",
        productoId: coca.id
      },
      {
        codigoBarra: "7509876543210",
        productoId: arroz.id
      }
    ]
  })


  // 📦 Lotes
  await prisma.lote.createMany({
    data: [
      {
        numeroLote: "COCA-001",
        cantidadInicial: 50,
        cantidadDisponible: 50,
        precioVenta: 1.25,
        productoId: coca.id
      },
      {
        numeroLote: "COCA-002",
        cantidadInicial: 30,
        cantidadDisponible: 30,
        precioVenta: 1.30,
        productoId: coca.id
      },
      {
        numeroLote: "ARROZ-001",
        cantidadInicial: 100,
        cantidadDisponible: 100,
        precioVenta: 0.90,
        productoId: arroz.id
      }
    ]
  })


  console.log("🌱 Seed completado")
}

main()
  .catch((e) => {
    console.error(e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })