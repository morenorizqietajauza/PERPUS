import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // ⭐ opsional tapi sangat disarankan
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // ⭐ WAJIB
})
export class PrismaModule {}
