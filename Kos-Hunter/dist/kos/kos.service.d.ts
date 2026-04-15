import { PrismaService } from '../prisma/prisma.service';
import { CreateKosDto } from './dto/create-kos.dto';
export declare class KosService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: CreateKosDto): any;
    findAll(): any;
    findOne(id: number): any;
    remove(id: number): any;
}
