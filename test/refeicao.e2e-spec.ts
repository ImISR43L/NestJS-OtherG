import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('RefeicaoController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/refeicoes (POST) - criar uma refeição', () => {
    return request(app.getHttpServer())
      .post('/refeicoes')
      .send({
        usuarioId: 1,
        tipoRefeicao: 'Almoço',
        hora: new Date().toISOString(),
        descricao: 'Arroz, feijão e carne',
        fomeNivel: 3,
        satisfacaoNivel: 4,
        alimentos: [],
      })
      .expect(201)
      .then((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.tipoRefeicao).toBe('Almoço');
      });
  });

  it('/refeicoes (GET) - listar todas', () => {
    return request(app.getHttpServer())
      .get('/refeicoes')
      .expect(200)
      .then((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });

  it('/refeicoes/:id (GET) - obter uma por id', () => {
    return request(app.getHttpServer())
      .get('/refeicoes/1')
      .expect(200)
      .then((res) => {
        expect(res.body).toHaveProperty('id', 1);
      });
  });

  it('/refeicoes/:id (PATCH) - atualizar uma refeição', () => {
    return request(app.getHttpServer())
      .patch('/refeicoes/1')
      .send({ descricao: 'Feijoada', fomeNivel: 4 })
      .expect(200)
      .then((res) => {
        expect(res.body.descricao).toBe('Feijoada');
      });
  });

  it('/refeicoes/:id (DELETE) - deletar uma refeição', () => {
    return request(app.getHttpServer())
      .delete('/refeicoes/1')
      .expect(200)
      .then((res) => {
        expect(res.body).toHaveProperty('id', 1);
      });
  });
});
