import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Usuario (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  it('/usuario (POST) should create usuario', () => {
    return request(app.getHttpServer())
      .post('/usuario')
      .send({
        nome: 'Guilherme',
        email: 'gui@email.com',
        senha: 'senha123',
        dataNasc: '2000-01-01T00:00:00.000Z',
        peso: 75,
        altura: 180,
        objetivo: 'Emagrecer',
        telefone: '11999999999',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.nome).toBe('Guilherme');
      });
  });

  it('/usuario (GET) should return all usuarios', () => {
    return request(app.getHttpServer())
      .get('/usuario')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
