import { Test, TestingModule } from '@nestjs/testing';
import { AlimentoService } from './alimento.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAlimentoDto } from './dto/create-alimento.dto';
import { UpdateAlimentoDto } from './dto/update-alimento.dto';

describe('AlimentoService', () => {
  let service: AlimentoService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AlimentoService, PrismaService],
    }).compile();

    service = module.get<AlimentoService>(AlimentoService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new alimento', async () => {
    const dto: CreateAlimentoDto = {
      nome: 'Banana',
      calorias: 89,
      categoria: 'Fruta',
    };

    const result = { id: 1, ...dto };

    jest.spyOn(prisma.alimento, 'create').mockResolvedValue(result as any);

    expect(await service.create(dto)).toEqual(result);
  });

  it('should return all alimentos', async () => {
    const result = [
      { id: 1, nome: 'Banana', calorias: 89, categoria: 'Fruta' },
    ];
    jest.spyOn(prisma.alimento, 'findMany').mockResolvedValue(result as any);
    expect(await service.findAll()).toEqual(result);
  });

  it('should return one alimento by id', async () => {
    const result = { id: 1, nome: 'Banana', calorias: 89, categoria: 'Fruta' };
    jest.spyOn(prisma.alimento, 'findUnique').mockResolvedValue(result as any);
    expect(await service.findOne(1)).toEqual(result);
  });

  it('should update an alimento', async () => {
    const dto: UpdateAlimentoDto = {
      nome: 'Maçã',
      calorias: 52,
      categoria: 'Fruta',
    };
    const result = { id: 1, ...dto };
    jest.spyOn(prisma.alimento, 'update').mockResolvedValue(result as any);
    jest.spyOn(service, 'findOne').mockResolvedValue(result as any);
    expect(await service.update(1, dto)).toEqual(result);
  });

  it('should delete an alimento', async () => {
    const result = { id: 1, nome: 'Banana', calorias: 89, categoria: 'Fruta' };
    jest.spyOn(prisma.alimento, 'delete').mockResolvedValue(result as any);
    jest.spyOn(service, 'findOne').mockResolvedValue(result as any);
    expect(await service.remove(1)).toEqual(result);
  });
});
