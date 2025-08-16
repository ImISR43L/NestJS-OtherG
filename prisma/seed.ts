// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.usuario.createMany({
    data: [
      {
        nome: 'João da Silva',
        email: 'joao@email.com',
        senha: 'senha123',
        dataNasc: new Date('1990-01-01'),
        peso: 80,
        altura: 180,
        objetivo: 'Perder peso',
        telefone: '11999999999',
      },
      {
        nome: 'Maria Oliveira',
        email: 'maria@email.com',
        senha: 'senha123',
        dataNasc: new Date('1985-05-15'),
        peso: 65,
        altura: 165,
        objetivo: 'Manter forma',
        telefone: '11888888888',
      },
    ],
    skipDuplicates: true,
  });
  await prisma.alimento.createMany({
    data: [
      {
        nome: 'Banana',
        calorias: 89,
        categoria: 'Fruta',
      },
      {
        nome: 'Arroz Integral',
        calorias: 130,
        categoria: 'Grão',
      },
      {
        nome: 'Peito de Frango',
        calorias: 165,
        categoria: 'Proteína',
      },
      {
        nome: 'Ovo Cozido',
        calorias: 78,
        categoria: 'Proteína',
      },
      {
        nome: 'Brócolis',
        calorias: 34,
        categoria: 'Vegetal',
      },
    ],
    skipDuplicates: true,
  });
  const usuario = await prisma.usuario.findFirst();

  if (usuario) {
    await prisma.refeicao.createMany({
      data: [
        {
          usuarioId: usuario.id,
          tipoRefeicao: 'Café da Manhã',
          hora: new Date('2024-06-30T08:00:00Z'),
          descricao: 'Café com pão integral e frutas',
          fomeNivel: 4,
          satisfacaoNivel: 5,
        },
        {
          usuarioId: usuario.id,
          tipoRefeicao: 'Almoço',
          hora: new Date('2024-06-30T12:30:00Z'),
          descricao: 'Arroz, feijão, peito de frango e salada',
          fomeNivel: 5,
          satisfacaoNivel: 4,
        },
        {
          usuarioId: usuario.id,
          tipoRefeicao: 'Jantar',
          hora: new Date('2024-06-30T19:30:00Z'),
          descricao: 'Sopa de legumes e ovos cozidos',
          fomeNivel: 3,
          satisfacaoNivel: 4,
        },
      ],
      skipDuplicates: true,
    });
  }
  if (usuario) {
    await prisma.metaDiaria.createMany({
      data: [
        {
          usuarioId: usuario.id,
          dataMeta: new Date('2024-06-28'),
          calDiarias: 2200,
          aguaMl: 2000,
          atingidoPorcentagem: 75,
        },
        {
          usuarioId: usuario.id,
          dataMeta: new Date('2024-06-29'),
          calDiarias: 2000,
          aguaMl: 1800,
          atingidoPorcentagem: 90,
        },
        {
          usuarioId: usuario.id,
          dataMeta: new Date('2024-06-30'),
          calDiarias: 2100,
          aguaMl: 1900,
          atingidoPorcentagem: 80,
        },
      ],
      skipDuplicates: true,
    });
  }
  const refeicoes = await prisma.refeicao.findMany({
    where: { usuarioId: usuario.id },
    orderBy: { hora: 'asc' },
  });

  const alimentos = await prisma.alimento.findMany();

  if (refeicoes.length && alimentos.length) {
    const [cafeDaManha, almoco, jantar] = refeicoes;

    const banana = alimentos.find((a) => a.nome === 'Banana');
    const arrozIntegral = alimentos.find((a) => a.nome === 'Arroz Integral');
    const frango = alimentos.find((a) => a.nome === 'Peito de Frango');
    const ovo = alimentos.find((a) => a.nome === 'Ovo Cozido');
    const brocolis = alimentos.find((a) => a.nome === 'Brócolis');

    await prisma.alimentoRefeicao.createMany({
      data: [
        // Café da manhã
        {
          alimentoId: banana?.id!,
          refeicaoId: cafeDaManha.id,
          quantidade: 1,
        },
        // Almoço
        {
          alimentoId: arrozIntegral?.id!,
          refeicaoId: almoco.id,
          quantidade: 150,
        },
        {
          alimentoId: frango?.id!,
          refeicaoId: almoco.id,
          quantidade: 120,
        },
        {
          alimentoId: brocolis?.id!,
          refeicaoId: almoco.id,
          quantidade: 80,
        },
        // Jantar
        {
          alimentoId: ovo?.id!,
          refeicaoId: jantar.id,
          quantidade: 2,
        },
        {
          alimentoId: brocolis?.id!,
          refeicaoId: jantar.id,
          quantidade: 100,
        },
      ],
      skipDuplicates: true,
    });
  }
  if (usuario) {
    await prisma.exercicio.createMany({
      data: [
        {
          usuarioId: usuario.id,
          tipo: 'Corrida',
          hora: new Date('2024-06-30T07:00:00Z'),
          duracaoMin: 30,
          caloriasGastas: 300,
          intensidade: 'Alta',
          equipamento: 'Tênis de corrida',
        },
        {
          usuarioId: usuario.id,
          tipo: 'Bicicleta ergométrica',
          hora: new Date('2024-06-29T18:00:00Z'),
          duracaoMin: 45,
          caloriasGastas: 400,
          intensidade: 'Moderada',
          equipamento: 'Bike ergométrica',
        },
        {
          usuarioId: usuario.id,
          tipo: 'Caminhada',
          hora: new Date('2024-06-28T08:30:00Z'),
          duracaoMin: 60,
          caloriasGastas: 250,
          intensidade: 'Baixa',
          equipamento: 'Tênis confortável',
        },
      ],
      skipDuplicates: true,
    });
  }
}

main()
  .then(() => {
    console.log('Seeds inseridos com sucesso!');
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
