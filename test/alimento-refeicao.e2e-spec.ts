import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('AlimentoRefeicaoController (e2e)', () => {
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

  it('/alimentorefeicoes (POST) - criar alimento refeição', () => {
    return request(app.getHttpServer())
      .post('/alimentorefeicoes')
      .send({
        alimentoId: 1,
        refeicaoId: 1,
        quantidade: 2,
      })
      .expect(201)
      .then((res) => {
        expect(res.body).toHaveProperty('alimentoId', 1);
        expect(res.body).toHaveProperty('refeicaoId', 1);
        expect(res.body).toHaveProperty('quantidade', 2);
      });
  });

  it('/alimentorefeicoes (GET) - listar todos', () => {
    return request(app.getHttpServer())
      .get('/alimentorefeicoes')
      .expect(200)
      .then((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });

  it('/alimentorefeicoes/:alimentoId/:refeicaoId (GET) - obter um', () => {
    return request(app.getHttpServer())
      .get('/alimentorefeicoes/1/1')
      .expect(200)
      .then((res) => {
        expect(res.body).toHaveProperty('alimentoId', 1);
        expect(res.body).toHaveProperty('refeicaoId', 1);
      });
  });

  it('/alimentorefeicoes/:alimentoId/:refeicaoId (PATCH) - atualizar', () => {
    return request(app.getHttpServer())
      .patch('/alimentorefeicoes/1/1')
      .send({ quantidade: 5 })
      .expect(200)
      .then((res) => {
        expect(res.body.quantidade).toBe(5);
      });
  });

  it('/alimentorefeicoes/:alimentoId/:refeicaoId (DELETE) - deletar', () => {
    return request(app.getHttpServer())
      .delete('/alimentorefeicoes/1/1')
      .expect(200)
      .then((res) => {
        expect(res.body).toHaveProperty('alimentoId', 1);
        expect(res.body).toHaveProperty('refeicaoId', 1);
      });
  });
});
