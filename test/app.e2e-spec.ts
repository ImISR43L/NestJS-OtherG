import request from 'supertest';
import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('App E2E (Todos os Modelos)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    prisma = app.get(PrismaService);

    // Limpar dados antes dos testes
    await prisma.alimentoRefeicao.deleteMany();
    await prisma.exercicio.deleteMany();
    await prisma.refeicao.deleteMany();
    await prisma.metaDiaria.deleteMany();
    await prisma.alimento.deleteMany();
    await prisma.usuario.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  // USUARIO
  describe('Usuario', () => {
    let usuarioId: number;

    it('POST /usuario', async () => {
      const res = await request(app.getHttpServer())
        .post('/usuario')
        .send({
          nome: 'João Silva',
          email: 'joao@example.com',
          senha: '123456',
          dataNasc: '1990-01-01T00:00:00.000Z',
          peso: 75,
          altura: 180,
          objetivo: 'Perder peso',
          telefone: '11999999999',
        })
        .expect(201);

      expect(res.body).toHaveProperty('id');
      usuarioId = res.body.id;
    });

    it('GET /usuario', async () => {
      const res = await request(app.getHttpServer())
        .get('/usuario')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it('PUT /usuario/:id', async () => {
      const res = await request(app.getHttpServer())
        .put(`/usuario/${usuarioId}`)
        .send({
          nome: 'João Silva Atualizado',
          email: 'joao@example.com',
          senha: '123456',
          dataNasc: '1990-01-01T00:00:00.000Z',
          peso: 78,
          altura: 180,
          objetivo: 'Ganhar massa',
          telefone: '11999999999',
        })
        .expect(200);

      expect(res.body.nome).toBe('João Silva Atualizado');
    });

    it('DELETE /usuario/:id', async () => {
      const res = await request(app.getHttpServer())
        .delete(`/usuario/${usuarioId}`)
        .expect(200);
      expect(res.body.id).toBe(usuarioId);
    });
  });

  // ALIMENTO
  describe('Alimento', () => {
    let alimentoId: number;

    it('POST /alimento', async () => {
      const res = await request(app.getHttpServer())
        .post('/alimento')
        .send({
          nome: 'Banana',
          calorias: 89,
          categoria: 'Fruta',
        })
        .expect(201);

      expect(res.body).toHaveProperty('id');
      alimentoId = res.body.id;
    });

    it('GET /alimento', async () => {
      const res = await request(app.getHttpServer())
        .get('/alimento')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it('PATCH /alimento/:id', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/alimento/${alimentoId}`)
        .send({ calorias: 100 })
        .expect(200);

      expect(res.body.calorias).toBe(100);
    });

    it('DELETE /alimento/:id', async () => {
      const res = await request(app.getHttpServer())
        .delete(`/alimento/${alimentoId}`)
        .expect(200);
      expect(res.body.id).toBe(alimentoId);
    });
  });

  // META DIARIA
  describe('MetaDiaria', () => {
    let usuarioId: number;
    let metaId: number;

    beforeAll(async () => {
      const user = await prisma.usuario.create({
        data: {
          nome: 'Ana',
          email: 'ana@example.com',
          senha: '123456',
          dataNasc: new Date('1992-05-15'),
          peso: 65,
          altura: 165,
          objetivo: 'Manter peso',
          telefone: '11988888888',
        },
      });
      usuarioId = user.id;
    });

    it('POST /metadiaria', async () => {
      const res = await request(app.getHttpServer())
        .post('/metadiaria')
        .send({
          usuarioId,
          dataMeta: new Date().toISOString(),
          calDiarias: 2000,
          aguaMl: 2000,
          atingidoPorcentagem: 50,
        })
        .expect(201);

      expect(res.body).toHaveProperty('id');
      metaId = res.body.id;
    });

    it('GET /metadiaria', async () => {
      const res = await request(app.getHttpServer())
        .get('/metadiaria')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it('PUT /metadiaria/:id', async () => {
      const res = await request(app.getHttpServer())
        .put(`/metadiaria/${metaId}`)
        .send({
          usuarioId,
          dataMeta: new Date().toISOString(),
          calDiarias: 2200,
          aguaMl: 2100,
          atingidoPorcentagem: 60,
        })
        .expect(200);

      expect(res.body.calDiarias).toBe(2200);
    });

    it('DELETE /metadiaria/:id', async () => {
      const res = await request(app.getHttpServer())
        .delete(`/metadiaria/${metaId}`)
        .expect(200);
      expect(res.body.id).toBe(metaId);
    });
  });

  // REFEICAO
  describe('Refeicao', () => {
    let usuarioId: number;
    let refeicaoId: number;

    beforeAll(async () => {
      const user = await prisma.usuario.create({
        data: {
          nome: 'Carlos',
          email: 'carlos@example.com',
          senha: '123456',
          dataNasc: new Date('1985-08-20'),
          peso: 80,
          altura: 175,
          objetivo: 'Ganhar massa',
          telefone: '11977777777',
        },
      });
      usuarioId = user.id;
    });

    it('POST /refeicao', async () => {
      const res = await request(app.getHttpServer())
        .post('/refeicao')
        .send({
          usuarioId,
          tipoRefeicao: 'Almoço',
          descricao: 'Arroz, feijão e frango',
          fomeNivel: 3,
          satisfacaoNivel: 4,
        })
        .expect(201);

      expect(res.body).toHaveProperty('id');
      refeicaoId = res.body.id;
    });

    it('GET /refeicao', async () => {
      const res = await request(app.getHttpServer())
        .get('/refeicao')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('PATCH /refeicao/:id', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/refeicao/${refeicaoId}`)
        .send({ descricao: 'Arroz, feijão, frango e salada' })
        .expect(200);

      expect(res.body.descricao).toBe('Arroz, feijão, frango e salada');
    });

    it('DELETE /refeicao/:id', async () => {
      const res = await request(app.getHttpServer())
        .delete(`/refeicao/${refeicaoId}`)
        .expect(200);
      expect(res.body.id).toBe(refeicaoId);
    });
  });

  // ALIMENTOREFEICAO
  describe('AlimentoRefeicao', () => {
    let usuarioId: number;
    let refeicaoId: number;
    let alimentoId: number;

    beforeAll(async () => {
      const user = await prisma.usuario.create({
        data: {
          nome: 'Lucas',
          email: 'lucas@example.com',
          senha: '123456',
          dataNasc: new Date('1995-11-25'),
          peso: 70,
          altura: 170,
          objetivo: 'Manter peso',
          telefone: '11966666666',
        },
      });
      usuarioId = user.id;

      const alimento = await prisma.alimento.create({
        data: { nome: 'Maçã', calorias: 52, categoria: 'Fruta' },
      });
      alimentoId = alimento.id;

      const refeicao = await prisma.refeicao.create({
        data: {
          usuarioId,
          tipoRefeicao: 'Jantar',
          descricao: 'Maçã e iogurte',
          fomeNivel: 2,
          satisfacaoNivel: 3,
        },
      });
      refeicaoId = refeicao.id;
    });

    it('POST /alimentorefeciao', async () => {
      const res = await request(app.getHttpServer())
        .post('/alimentorefeciao')
        .send({
          alimentoId,
          refeicaoId,
          quantidade: 2,
        })
        .expect(201);

      expect(res.body.alimentoId).toBe(alimentoId);
      expect(res.body.refeicaoId).toBe(refeicaoId);
    });

    it('GET /alimentorefeciao', async () => {
      const res = await request(app.getHttpServer())
        .get('/alimentorefeciao')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('DELETE /alimentorefeciao', async () => {
      const res = await request(app.getHttpServer())
        .delete('/alimentorefeciao')
        .send({ alimentoId, refeicaoId })
        .expect(200);

      expect(res.body.alimentoId).toBe(alimentoId);
      expect(res.body.refeicaoId).toBe(refeicaoId);
    });
  });

  // EXERCICIO
  describe('Exercicio', () => {
    let usuarioId: number;
    let exercicioId: number;

    beforeAll(async () => {
      const user = await prisma.usuario.create({
        data: {
          nome: 'Fernanda',
          email: 'fernanda@example.com',
          senha: '123456',
          dataNasc: new Date('1993-07-07'),
          peso: 65,
          altura: 168,
          objetivo: 'Emagrecer',
          telefone: '11955555555',
        },
      });
      usuarioId = user.id;
    });

    it('POST /exercicio', async () => {
      const res = await request(app.getHttpServer())
        .post('/exercicio')
        .send({
          usuarioId,
          tipo: 'Bicicleta',
          duracaoMin: 45,
          caloriasGastas: 400,
          intensidade: 'Moderada',
          equipamento: 'Bicicleta ergométrica',
        })
        .expect(201);

      expect(res.body.tipo).toBe('Bicicleta');
      exercicioId = res.body.id;
    });

    it('GET /exercicio', async () => {
      const res = await request(app.getHttpServer())
        .get('/exercicio')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('PATCH /exercicio/:id', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/exercicio/${exercicioId}`)
        .send({ duracaoMin: 50 })
        .expect(200);

      expect(res.body.duracaoMin).toBe(50);
    });

    it('DELETE /exercicio/:id', async () => {
      const res = await request(app.getHttpServer())
        .delete(`/exercicio/${exercicioId}`)
        .expect(200);
      expect(res.body.id).toBe(exercicioId);
    });
  });
});
