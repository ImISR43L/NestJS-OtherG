import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('MetaDiaria (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let metaId: number;
  let userId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();

    prisma = app.get<PrismaService>(PrismaService);

    // ✅ Criação de usuário com todos os campos obrigatórios
    const user = await prisma.usuario.create({
      data: {
        nome: 'Teste',
        email: 'teste.metadiaria@teste.com',
        senha: '123456',
        dataNasc: new Date('2000-01-01'),
        peso: 70,
        altura: 175,
        objetivo: 'Manter forma',
        telefone: '11999999999',
      },
    });

    userId = user.id;
  });

  afterAll(async () => {
    await prisma.metaDiaria.deleteMany();
    await prisma.usuario.deleteMany();
    await app.close();
  });

  it('/meta-diaria (POST)', async () => {
    const response = await request(app.getHttpServer())
      .post('/meta-diaria')
      .send({
        usuarioId: userId,
        dataMeta: new Date().toISOString(),
        calDiarias: 2000,
        aguaMl: 3000,
        atingidoPorcentagem: 50,
      })
      .expect(201);

    metaId = response.body.id;

    expect(response.body).toMatchObject({
      usuarioId: userId,
      calDiarias: 2000,
      aguaMl: 3000,
      atingidoPorcentagem: 50,
    });
  });

  it('/meta-diaria (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get('/meta-diaria')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('/meta-diaria/:id (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get(`/meta-diaria/${metaId}`)
      .expect(200);

    expect(response.body.id).toBe(metaId);
  });

  it('/meta-diaria/:id (PATCH)', async () => {
    const response = await request(app.getHttpServer())
      .patch(`/meta-diaria/${metaId}`)
      .send({ calDiarias: 2500 })
      .expect(200);

    expect(response.body.calDiarias).toBe(2500);
  });

  it('/meta-diaria/:id (DELETE)', async () => {
    await request(app.getHttpServer())
      .delete(`/meta-diaria/${metaId}`)
      .expect(200);
  });
});
