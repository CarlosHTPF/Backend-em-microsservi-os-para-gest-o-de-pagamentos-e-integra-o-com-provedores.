import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

  await prisma.assinatura.deleteMany();
  await prisma.plano.deleteMany();
  await prisma.cliente.deleteMany();

  const clientes = [];

  for (let i = 1; i <= 10; i++) {

    const cliente = await prisma.cliente.create({
      data: {
        nome: `Cliente ${i}`,
        email: `cliente${i}@email.com`
      }
    });

    clientes.push(cliente);
  }

  const planos = [];

  for (let i = 1; i <= 5; i++) {

    const plano = await prisma.plano.create({
      data: {
        nome: `Plano ${i}`,
        custoMensal: 99.9 * i,
        descricao: `Descrição do plano ${i}`
      }
    });

    planos.push(plano);
  }

  for (let i = 0; i < 5; i++) {

    const dataInicio = new Date();

    const dataFim = new Date();

    dataFim.setDate(dataFim.getDate() + 365);

    await prisma.assinatura.create({
      data: {

        codigoAssinatura: `ASS-00${i + 1}`,

        clienteId: clientes[i].id,
        planoId: planos[i].id,

        custoFinal: planos[i].custoMensal,

        descricao: `Assinatura do cliente ${i + 1}`,

        dataInicio,
        dataFim,

        status: 'ATIVO'

      }
    });
  }

  console.log('Seed executado com sucesso');

}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });