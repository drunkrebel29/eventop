import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { LeadsModule } from './leads/leads.module';
import { VendorsModule } from './vendors/vendors.module';

@Module({
  imports: [PrismaModule, LeadsModule, VendorsModule],
})
export class AppModule {}
