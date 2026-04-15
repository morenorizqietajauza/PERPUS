import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateKosDto } from './dto/create-kos.dto';


@Injectable()
export class KosService {

  constructor(private prisma: PrismaService) {}

  create(data: CreateKosDto) {
    return this.prisma.kos.create({
      data
    });
  }

  findAll() {
    return this.prisma.kos.findMany({
      include: {
        owner: true
      }
    });
  }

  findOne(id: number) {
    return this.prisma.kos.findUnique({
      where: { id }
    });
  }

  remove(id: number) {
    return this.prisma.kos.delete({
      where: { id }
    });
  } 
}