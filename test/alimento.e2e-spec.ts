import request from 'supertest';
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';

describe('AlimentoController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  let alimentoId: number;

  it('/alimento (POST)', () => {
    return request(app.getHttpServer())
      .post('/alimento')
      .send({ nome: 'Arroz', calorias: 130, categoria: 'Carboidrato' })
      .expect(201)
      .then((response) => {
        alimentoId = response.body.id;
        expect(response.body.nome).toBe('Arroz');
      });
  });

  it('/alimento (GET)', () => {
    return request(app.getHttpServer())
      .get('/alimento')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });

  it('/alimento/:id (GET)', () => {
    return request(app.getHttpServer())
      .get(`/alimento/${alimentoId}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toBe(alimentoId);
      });
  });

  it('/alimento/:id (PATCH)', () => {
    return request(app.getHttpServer())
      .patch(`/alimento/${alimentoId}`)
      .send({ calorias: 135 })
      .expect(200)
      .expect((res) => {
        expect(res.body.calorias).toBe(135);
      });
  });

  it('/alimento/:id (DELETE)', () => {
    return request(app.getHttpServer())
      .delete(`/alimento/${alimentoId}`)
      .expect(200);
  });

  afterAll(async () => {
    await app.close();
  });
});
