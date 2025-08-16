import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('ExercicioController (e2e)', () => {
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

  let createdId: number;

  it('/exercicios (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/exercicios')
      .send({
        usuarioId: 1,
        tipo: 'Corrida',
        duracaoMin: 30,
        caloriasGastas: 250,
        intensidade: 'Moderada',
        equipamento: 'Tênis',
      })
      .expect(201);

    expect(res.body).toHaveProperty('id');
    createdId = res.body.id;
  });

  it('/exercicios (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get('/exercicios')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('/exercicios/:id (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get(`/exercicios/${createdId}`)
      .expect(200);

    expect(res.body).toHaveProperty('id', createdId);
  });

  it('/exercicios/:id (PATCH)', async () => {
    const res = await request(app.getHttpServer())
      .patch(`/exercicios/${createdId}`)
      .send({
        tipo: 'Caminhada',
        duracaoMin: 45,
      })
      .expect(200);

    expect(res.body.tipo).toBe('Caminhada');
  });

  it('/exercicios/:id (DELETE)', async () => {
    const res = await request(app.getHttpServer())
      .delete(`/exercicios/${createdId}`)
      .expect(200);

    expect(res.body).toHaveProperty('id', createdId);
  });
});
